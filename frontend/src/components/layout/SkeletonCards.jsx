export default function SkeletonCards() {
  return (
    <div className="section-container grid gap-6 py-10 md:grid-cols-2 lg:grid-cols-3">
      {[...Array(3)].map((_, idx) => (
        <div key={idx} className="animate-pulse rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
          <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-3 h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-2 h-4 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
          <div className="mt-4 h-8 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
        </div>
      ))}
    </div>
  );
}
