import { NextRequest, NextResponse } from "next/server";
import type { NewsResponse } from "@/types/news";
import { fetchNews, DEFAULT_QUERY } from "@/lib/fetchNews";

export const revalidate = 600; // 10분 캐싱

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim() || DEFAULT_QUERY;

  try {
    const items = await fetchNews(q);

    const body: NewsResponse = {
      items,
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json(body);
  } catch (error) {
    console.error(`[api/news] q="${q}" fetch failed:`, error);
    return NextResponse.json(
      { error: "뉴스를 불러오는 중 문제가 발생했습니다. 잠시 후 다시 시도해주세요." },
      { status: 502 },
    );
  }
}
