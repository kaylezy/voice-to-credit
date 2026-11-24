import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, AppState } from "react-native";
import { getCurrentUserId, syncQueue, usePendingCount } from "./offlineQueue";
import { sendQueued } from "./api/transactionsApi"; // adjust to the real path of transactionsApi.ts

export function useOfflineSync(): number {
  const [userId, setUserId] = useState<string | undefined>();
  const pending = usePendingCount(userId);
  const busy = useRef(false);

  const run = useCallback(async () => {
    if (!userId || busy.current) return;
    busy.current = true;
    try {
      const r = await syncQueue(userId, sendQueued);
      if (r.sent > 0) {
        Alert.alert("Back online", `${r.sent} offline transaction${r.sent === 1 ? "" : "s"} uploaded.`);
      }
    } finally {
      busy.current = false;
    }
  }, [userId]);

  useEffect(() => {
    getCurrentUserId().then((id) => setUserId(id ?? undefined));
  }, []);

  useEffect(() => {
    if (!userId) return;
    run();
    const sub = AppState.addEventListener("change", (s) => {
      if (s === "active") run();
    });
    const timer = setInterval(run, 30_000);
    return () => {
      sub.remove();
      clearInterval(timer);
    };
  }, [userId, run]);

  return pending;
}