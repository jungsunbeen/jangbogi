import Header from "@/components/Header";
import NewsList from "@/components/NewsList";

export default function Home() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl px-4 py-6">
        <NewsList />
      </main>
      <footer className="mx-auto max-w-3xl px-4 pb-8 text-center text-xs text-gray-400 dark:text-gray-600">
        데이터 출처: 구글 뉴스 RSS · 10분마다 갱신
      </footer>
    </>
  );
}
