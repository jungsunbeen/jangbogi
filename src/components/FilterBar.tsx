"use client";

export const CATEGORIES = [
  { label: "전체", query: "주식 증시" },
  { label: "코스피", query: "코스피" },
  { label: "코스닥", query: "코스닥" },
  { label: "반도체", query: "반도체 주가" },
  { label: "미국증시", query: "미국증시 나스닥 S&P500" },
  { label: "환율", query: "원달러 환율" },
  { label: "금리", query: "기준금리 채권" },
  { label: "2차전지", query: "2차전지 주가" },
  { label: "AI", query: "AI 관련주" },
  { label: "로봇", query: "로봇 관련주" },
  { label: "바이오", query: "바이오 제약 주가" },
  { label: "방산", query: "방산 관련주" },
  { label: "조선", query: "조선주 수주" },
  { label: "원전·전력", query: "원자력 전력 인프라 관련주" },
  { label: "우주항공", query: "우주항공 관련주" },
  { label: "증권", query: "증권사 리포트" },
] as const;

export type Category = (typeof CATEGORIES)[number];

interface FilterBarProps {
  selected: string;
  onSelect: (category: Category) => void;
}

export default function FilterBar({ selected, onSelect }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => {
        const isActive = category.label === selected;
        return (
          <button
            key={category.label}
            type="button"
            onClick={() => onSelect(category)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-900"
                : "border border-gray-300 text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
            }`}
          >
            {category.label}
          </button>
        );
      })}
    </div>
  );
}
