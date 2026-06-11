import { XMLParser } from "fast-xml-parser";
import type { NewsItem } from "@/types/news";

const MAX_ITEMS = 20;
export const DEFAULT_QUERY = "주식 증시";

interface RssItem {
  title?: string;
  link?: string;
  pubDate?: string;
  source?: { "#text"?: string } | string;
}

function parseSource(source: RssItem["source"]): string {
  if (!source) return "구글 뉴스";
  if (typeof source === "string") return source;
  return source["#text"] ?? "구글 뉴스";
}

/** 구글 뉴스 RSS를 fetch해서 NewsItem 배열로 파싱한다. 실패 시 throw. */
export async function fetchNews(query: string): Promise<NewsItem[]> {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(
    query,
  )}&hl=ko&gl=KR&ceid=KR:ko`;

  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
    },
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    throw new Error(`RSS fetch failed: ${res.status}`);
  }

  const xml = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false });
  const parsed = parser.parse(xml);

  const rawItems: RssItem[] = parsed?.rss?.channel?.item ?? [];
  const list = Array.isArray(rawItems) ? rawItems : [rawItems];

  return list.slice(0, MAX_ITEMS).map((item) => ({
    title: String(item.title ?? ""),
    link: String(item.link ?? ""),
    pubDate: item.pubDate
      ? new Date(item.pubDate).toISOString()
      : new Date().toISOString(),
    source: parseSource(item.source),
  }));
}
