import { useEffect, useState } from 'react';
import { apiFetch } from '@/lib/api';
import { fetchAnalytics } from '@/features/finance/analyticsApi';

type Business = { name: string; category: string | null; location: string | null };

type Preview = {
  loading: boolean;
  name: string;
  sub: string;
  initials: string;
  grossProfit: number | null;
  count: number | null;
};

export function useExportPreview(): Preview {
  const [state, setState] = useState<Preview>({
    loading: true,
    name: 'My Business',
    sub: '',
    initials: 'MB',
    grossProfit: null,
    count: null,
  });

  useEffect(() => {
    let active = true;
    (async () => {
      const [b, a] = await Promise.all([
        apiFetch<Business[]>('/api/businesses'),
        fetchAnalytics('6m'),
      ]);
      if (!active) return;

      const biz = b.ok ? b.data[0] : undefined;
      const name = biz?.name ?? 'My Business';
      const initials =
        name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || 'MB';

      setState({
        loading: false,
        name,
        sub: [biz?.category, biz?.location].filter(Boolean).join(' • '),
        initials,
        grossProfit: a ? a.cards.total_sales.value - a.cards.total_purchases.value : null,
        count: a ? a.total_count : null,
      });
    })();
    return () => {
      active = false;
    };
  }, []);

  return state;
}