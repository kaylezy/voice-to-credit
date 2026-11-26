import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const LAST_USER_KEY = "offline_last_user_id";

export async function getCurrentUserId(): Promise<string | null> {
  try {
    const { data } = await supabase.auth.getSession();
    const id = data.session?.user.id ?? null;
    if (id) {
      AsyncStorage.setItem(LAST_USER_KEY, id).catch(() => {});
      return id;
    }
  } catch {
    // fall through to the saved id
  }
  try {
    return await AsyncStorage.getItem(LAST_USER_KEY);
  } catch {
    return null;
  }
}

export type QueuedTx = {
  key: string; // the idempotency key, so a retry never duplicates
  userId: string;
  body: Record<string, unknown>; // exactly what buildPayload produced
  party?: { kind: "customers" | "suppliers"; name: string }; // resolved at sync time
  createdAt: string;
};

export type SendResult =
  | { ok: true }
  | { ok: false; network: boolean; status?: number };

const STORE_KEY = "offline_tx_queue.v1";
const listeners = new Set<() => void>();
let syncing = false;

function notify() {
  listeners.forEach((l) => l());
}

async function readAll(): Promise<QueuedTx[]> {
  try {
    const raw = await AsyncStorage.getItem(STORE_KEY);
    return raw ? (JSON.parse(raw) as QueuedTx[]) : [];
  } catch {
    return [];
  }
}

async function writeAll(items: QueuedTx[]) {
  try {
    await AsyncStorage.setItem(STORE_KEY, JSON.stringify(items));
  } catch {
    // best effort
  }
  notify();
}

export async function enqueueTransaction(item: QueuedTx) {
  const all = await readAll();
  if (all.some((i) => i.key === item.key)) return; // already queued
  await writeAll([...all, item]);
}

export async function pendingCount(userId: string): Promise<number> {
  return (await readAll()).filter((i) => i.userId === userId).length;
}

/**
 * Sends queued items one by one, oldest first.
 * - success: removed
 * - network failure or 401/429/5xx: stop and keep everything for next time
 * - other 4xx (server rejected the data): drop it so it cannot block the queue
 */
export async function syncQueue(
  userId: string,
  send: (item: QueuedTx) => Promise<SendResult>
): Promise<{ sent: number; dropped: number; remaining: number }> {
  if (syncing) return { sent: 0, dropped: 0, remaining: await pendingCount(userId) };
  syncing = true;
  let sent = 0;
  let dropped = 0;
  try {
    const mine = (await readAll()).filter((i) => i.userId === userId);
    for (const item of mine) {
      const res = await send(item);
      if (res.ok) {
        sent += 1;
      } else if (res.network || res.status === 401 || res.status === 429 || (res.status ?? 0) >= 500) {
        break;
      } else {
        dropped += 1;
      }
      const latest = await readAll();
      await writeAll(latest.filter((i) => i.key !== item.key));
    }
  } finally {
    syncing = false;
  }
  return { sent, dropped, remaining: await pendingCount(userId) };
}

export function usePendingCount(userId: string | undefined): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!userId) {
      setCount(0);
      return;
    }
    const refresh = () => {
      pendingCount(userId).then(setCount);
    };
    refresh();
    listeners.add(refresh);
    return () => {
      listeners.delete(refresh);
    };
  }, [userId]);
  return count;
}