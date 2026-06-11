# 📈 장보기

한국 주식/증시 관련 최신 뉴스를 한눈에 보여주는 웹 서비스입니다. "장(시장) 보기"라는 중의적 이름입니다.

## 주요 기능

- 구글 뉴스 RSS 기반 뉴스 카드 리스트 (제목, 출처, 발행 시각, 원문 링크)
- 카테고리 필터: 전체 / 코스피 / 코스닥 / 반도체
- 발행 시각 한국어 상대시간 표시 (1일 이상은 `YYYY-MM-DD HH:mm`)
- 마지막 갱신 시각 표시
- 로딩 스켈레톤 UI
- 다크모드 토글 (localStorage에 설정 저장)
- RSS fetch 실패 시 친화적 에러 메시지 + 재시도 버튼

## 기술 스택

- **Next.js** (App Router, TypeScript)
- **Tailwind CSS v4**
- **fast-xml-parser** — RSS XML 파싱
- DB 없음 — Next.js 캐싱(`revalidate = 600`, 10분)으로 처리

## 아키텍처

```
브라우저(React) → /api/news?q=키워드 → API Route가 구글 뉴스 RSS fetch
→ XML을 JSON으로 파싱 → 10분 캐싱 후 응답 → React가 카드 리스트로 렌더
```

RSS는 항상 서버(API Route)에서 fetch하므로 CORS 문제가 없고 API 키도 필요 없습니다.

### API: `GET /api/news`

| 파라미터 | 설명 | 기본값 |
|---|---|---|
| `q` | 검색 키워드 | `주식 증시` |

응답 예시:

```json
{
  "items": [
    { "title": "...", "link": "https://...", "pubDate": "2026-06-11T03:00:00.000Z", "source": "연합뉴스" }
  ],
  "updatedAt": "2026-06-11T03:10:00.000Z"
}
```

최대 20개 항목을 반환하며 10분간 캐싱됩니다.

### API: `GET /api/summary` (AI 시황 요약)

헤드라인 20개를 **Google Gemini 무료 API**로 보내 3~4문장 시황 요약을 생성합니다.

- 키 발급: [Google AI Studio](https://aistudio.google.com/apikey) — 무료, 결제 수단 불필요
- `.env.local`에 `GEMINI_API_KEY=발급받은키` 추가
- 키가 없으면 `{ "summary": null }`을 반환하고 프론트에서 요약 섹션이 자동으로 숨겨집니다
- 10분 캐싱으로 무료 한도를 안전하게 지킵니다

## 로컬 실행

```bash
npm install
npm run dev
```

http://localhost:3000 에서 확인할 수 있습니다.

AI 요약을 켜려면 `.env.example`을 복사해 키를 넣으세요 (없어도 뉴스 리스트는 동작):

```bash
cp .env.example .env.local
# .env.local에 GEMINI_API_KEY 입력
```

Vercel 배포 시에는 프로젝트 Settings → Environment Variables에 `GEMINI_API_KEY`를 추가하면 됩니다.

## Vercel 배포

1. 이 저장소를 GitHub에 push
2. [vercel.com](https://vercel.com)에서 **New Project** → 저장소 import
3. 프레임워크가 Next.js로 자동 감지되므로 설정 없이 **Deploy** 클릭

또는 CLI 사용:

```bash
npm i -g vercel
vercel        # 프리뷰 배포
vercel --prod # 프로덕션 배포
```

## 프로젝트 구조

```
src/
├── app/
│   ├── api/news/route.ts   # RSS fetch + 파싱 + 캐싱 API
│   ├── layout.tsx          # 루트 레이아웃 (다크모드 초기화 스크립트)
│   └── page.tsx            # 메인 페이지
├── components/
│   ├── Header.tsx          # 헤더 + 다크모드 토글
│   ├── FilterBar.tsx       # 카테고리 필터 버튼
│   ├── NewsList.tsx        # 뉴스 fetch + 상태 관리
│   ├── NewsCard.tsx        # 뉴스 카드
│   └── NewsSkeleton.tsx    # 로딩 스켈레톤
├── lib/formatDate.ts       # 발행 시각 포맷 유틸
└── types/news.ts           # 공용 타입
```
# jangbogi
