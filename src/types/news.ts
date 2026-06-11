export interface NewsItem {
  title: string;
  link: string;
  pubDate: string; // ISO 8601
  source: string;
}

export interface NewsResponse {
  items: NewsItem[];
  updatedAt: string; // ISO 8601
}

export interface NewsError {
  error: string;
}
