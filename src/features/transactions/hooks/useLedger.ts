import { useCallback, useRef, useState } from "react";
import { useFocusEffect } from "expo-router";
import { apiFetch } from "@/lib/api";
import type { Transaction } from "../api/transactionsApi";

const PAGE_SIZE = 20;

export type LedgerFilters = { type?: string; from?: string; to?: string; q?: string };
type Page = { items: Transaction[]; has_more: boolean; next_offset: number };

function buildPath(f: LedgerFilters, offset: number): string {
  const parts = [`limit=${PAGE_SIZE}`, `offset=${offset}`];
  if (f.type) parts.push(`type=${encodeURIComponent(f.type)}`);
  if (f.from) parts.push(`from=${encodeURIComponent(f.from)}`);
  if (f.to) parts.push(`to=${encodeURIComponent(f.to)}`);
  if (f.q) parts.push(`q=${encodeURIComponent(f.q)}`);
  return `/api/transactions?${parts.join("&")}`;
}

export function useLedger(filters: LedgerFilters) {
  const [items, setItems] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  const filtersRef = useRef(filters);
  filtersRef.current = filters;
  const nextOffset = useRef(0);
  const requestId = useRef(0); // ignores answers from outdated requests
  const busyMore = useRef(false);
  const lastKey = useRef("");
  const key = JSON.stringify(filters);

  const loadFirst = useCallback(async () => {
    const id = ++requestId.current;
    const res = await apiFetch<Page>(buildPath(filtersRef.current, 0));
    if (id !== requestId.current) return;

    if (res.ok) {
      setItems(res.data.items);
      setHasMore(res.data.has_more);
      nextOffset.current = res.data.next_offset;
      setError(null);
    } else {
      setError(
        res.error === "network_error"
          ? "Can't reach the server. Pull down to try again."
          : "Couldn't load your transactions. Pull down to try again."
      );
    }
    setLoading(false);
  }, []);

  // Runs when the screen comes into view and whenever the filters change
  useFocusEffect(
    useCallback(() => {
      if (lastKey.current !== key) {
        lastKey.current = key;
        setLoading(true);
        setItems([]);
        setHasMore(false);
      }
      loadFirst();
    }, [key, loadFirst])
  );

  const loadMore = useCallback(async () => {
    if (busyMore.current || !hasMore) return;
    busyMore.current = true;
    setLoadingMore(true);
    const id = requestId.current;

    const res = await apiFetch<Page>(buildPath(filtersRef.current, nextOffset.current));
    if (id === requestId.current && res.ok) {
      setItems((prev) => {
        const seen = new Set(prev.map((t) => t.id));
        return [...prev, ...res.data.items.filter((t) => !seen.has(t.id))];
      });
      setHasMore(res.data.has_more);
      nextOffset.current = res.data.next_offset;
    }

    busyMore.current = false;
    setLoadingMore(false);
  }, [hasMore]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await loadFirst();
    setRefreshing(false);
  }, [loadFirst]);

  return { items, loading, loadingMore, refreshing, error, hasMore, refresh, loadMore };
}