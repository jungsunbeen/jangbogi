const rtf = new Intl.RelativeTimeFormat("ko", { numeric: "always" });

/** 1시간 미만 → "n분 전", 24시간 미만 → "n시간 전", 그 외 → "YYYY-MM-DD HH:mm" */
export function formatPubDate(iso: string, now: Date = new Date()): string {
  const date = new Date(iso);
  if (isNaN(date.getTime())) return "";

  const diffMin = Math.round((now.getTime() - date.getTime()) / 60_000);

  if (diffMin >= 0 && diffMin < 60) {
    return diffMin < 1 ? "방금 전" : rtf.format(-diffMin, "minute");
  }
  if (diffMin >= 60 && diffMin < 1440) {
    return rtf.format(-Math.floor(diffMin / 60), "hour");
  }

  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate(),
  )} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
