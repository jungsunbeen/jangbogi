"use client";

import type { NewsItem } from "@/types/news";
import { formatPubDate } from "@/lib/formatDate";

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
    >
      <h2 className="mb-2 line-clamp-2 font-semibold leading-snug">
        {item.title}
      </h2>
      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
        <span className="font-medium">{item.source}</span>
        <span aria-hidden>·</span>
        <time dateTime={item.pubDate}>{formatPubDate(item.pubDate)}</time>
      </div>
    </a>
  );
}
