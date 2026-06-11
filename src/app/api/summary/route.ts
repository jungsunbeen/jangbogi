import { NextRequest, NextResponse } from "next/server";
import { fetchNews, DEFAULT_QUERY } from "@/lib/fetchNews";

export const revalidate = 600; // 10분 캐싱 — Gemini 무료 한도 보호

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

export interface SummaryResponse {
  summary: string | null; // null이면 요약 기능 비활성 (키 없음)
  updatedAt: string;
}

async function summarize(titles: string[], topic: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY!;
  const prompt = [
    `다음은 한국 증시 "${topic}" 관련 최신 뉴스 헤드라인 목록이다.`,
    "이를 바탕으로 오늘의 시황을 3~4문장으로 요약하라.",
    "투자 조언은 하지 말고, 헤드라인에 없는 내용은 추측하지 마라.",
    "마크다운 없이 평문으로만 답하라.",
    "",
    ...titles.map((t, i) => `${i + 1}. ${t}`),
  ].join("\n");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    },
  );

  if (!res.ok) {
    throw new Error(`Gemini API error: ${res.status} ${await res.text()}`);
  }

  const data = await res.json();
  const text: unknown = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof text !== "string" || !text.trim()) {
    throw new Error("Gemini API returned empty response");
  }
  return text.trim();
}

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim() || DEFAULT_QUERY;

  // 키가 없으면 요약 기능 자체를 끈다 (프론트는 섹션을 숨김)
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json({
      summary: null,
      updatedAt: new Date().toISOString(),
    } satisfies SummaryResponse);
  }

  try {
    const items = await fetchNews(q);
    if (items.length === 0) {
      return NextResponse.json({
        summary: null,
        updatedAt: new Date().toISOString(),
      } satisfies SummaryResponse);
    }

    const summary = await summarize(
      items.map((item) => item.title),
      q,
    );

    return NextResponse.json({
      summary,
      updatedAt: new Date().toISOString(),
    } satisfies SummaryResponse);
  } catch (error) {
    console.error(`[api/summary] q="${q}" failed:`, error);
    return NextResponse.json(
      { error: "요약을 생성하지 못했습니다." },
      { status: 502 },
    );
  }
}
