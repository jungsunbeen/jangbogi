"use client";

import { useEffect, useState } from "react";

interface SummaryResult {
  query: string;
  summary: string | null; // null = 비활성/실패 → 섹션 숨김
}

/** 카테고리별 AI 시황 요약. 키가 없거나 실패하면 아무것도 렌더하지 않는다. */
export default function SummarySection({ query }: { query: string }) {
  const [result, setResult] = useState<SummaryResult | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      let summary: string | null = null;
      try {
        const res = await fetch(`/api/summary?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const json = await res.json();
          summary = json.summary ?? null;
        }
      } catch {
        // summary는 null 유지 → 섹션 숨김
      }
      if (!cancelled) setResult({ query, summary });
    })();

    return () => {
      cancelled = true;
    };
  }, [query]);

  const isLoading = result?.query !== query;

  if (isLoading) {
    return (
      <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900">
        <p className="mb-3 animate-pulse text-sm font-medium text-gray-500 dark:text-gray-400">
          ✨ AI가 뉴스를 요약 중이에요…
        </p>
        <div className="animate-pulse" aria-hidden>
          <div className="mb-2 h-3 w-full rounded bg-gray-100 dark:bg-gray-800" />
          <div className="h-3 w-4/6 rounded bg-gray-100 dark:bg-gray-800" />
        </div>
      </div>
    );
  }

  if (!result?.summary) return null;

  return (
    <section className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950">
      <h2 className="mb-2 text-sm font-bold text-amber-800 dark:text-amber-300">
        ✨ 오늘의 시황 요약
      </h2>
      <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">
        {result.summary}
      </p>
    </section>
  );
}
