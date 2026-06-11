export default function NewsSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="flex flex-col gap-3" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-gray-900"
        >
          <div className="mb-3 h-4 w-5/6 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="mb-3 h-4 w-3/6 rounded bg-gray-200 dark:bg-gray-700" />
          <div className="h-3 w-2/6 rounded bg-gray-100 dark:bg-gray-800" />
        </div>
      ))}
    </div>
  );
}
