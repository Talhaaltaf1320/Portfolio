import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="section-container flex min-h-[70vh] flex-col items-center justify-center">
      <h1 className="text-5xl font-bold">404</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Page not found</p>
      <Link to="/" className="mt-4 rounded-lg bg-brand-600 px-4 py-2 text-white">
        Go Home
      </Link>
    </section>
  );
}
