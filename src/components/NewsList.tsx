"use client";

import { useEffect, useState } from "react";
import type { NewsResponse } from "@/types/news";
import FilterBar, { CATEGORIES, type Category } from "@/components/FilterBar";
import NewsCard from "@/components/NewsCard";
import NewsSkeleton from "@/components/NewsSkeleton";
import SummarySection from "@/components/SummarySection";
import { formatPubDate } from "@/lib/formatDate";

interface FetchResult {
  query: string;
  data: NewsResponse | null; // null이면 에러
}

export default function NewsList() {
  const [category, setCategory] = useState<Category>(CATEGORIES[0]);
  const [result, setResult] = useState<FetchResult | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const query = category.query;

  useEffect(() => {
    let cancelled = false;

    (async () => {
      let data: NewsResponse | null = null;
      try {
        const res = await fetch(`/api/news?q=${encodeURIComponent(query)}`);
        if (res.ok) data = await res.json();
      } catch {
        // data는 null로 유지 → 에러 상태
      }
      if (!cancelled) setResult({ query, data });
    })();

    return () => {
      cancelled = true;
    };
  }, [query, refreshKey]);

  // 현재 카테고리의 결과가 아직 없으면 로딩 중
  const isLoading = result?.query !== query;
  const data = !isLoading ? result?.data : undefined;
  const isError = !isLoading && result?.data === null;

  const retry = () => {
    setResult(null);
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="flex flex-col gap-4">
      <FilterBar selected={category.label} onSelect={setCategory} />

      <SummarySection query={query} />

      {data && (
        <p className="text-xs text-gray-400 dark:text-gray-500">
          마지막 갱신: {formatPubDate(data.updatedAt)}
        </p>
      )}

      {isLoading && <NewsSkeleton />}

      {isError && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950">
          <p className="mb-3 font-medium text-red-700 dark:text-red-300">
            뉴스를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.
          </p>
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-1 rounded-full bg-red-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-700"
          >
            <span className="material-symbols-outlined text-base leading-none" aria-hidden>
              refresh
            </span>
            다시 시도
          </button>
        </div>
      )}

      {data && data.items.length === 0 && (
        <p className="py-12 text-center text-gray-500 dark:text-gray-400">
          표시할 뉴스가 없습니다.
        </p>
      )}

      {data && data.items.length > 0 && (
        <div className="flex flex-col gap-3">
          {data.items.map((item) => (
            <NewsCard key={item.link} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
