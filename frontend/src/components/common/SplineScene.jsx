import { Suspense, lazy } from "react";
const Spline = lazy(() => import("@splinetool/react-spline"));
import Hero from './../home/Hero';

export default function SplineScene({ url, className = "", style = {} }) {
  return (
    <div className={className} style={{ width: "100%", height: "100%", ...style }}>
      <Suspense fallback={
        <div className="h-full w-full animate-pulse rounded-2xl bg-brand-500/10" />
      }>
        <Spline
          scene={url}
          style={{ width: "100%", height: "100%" }}
        />
      </Suspense>
    </div>
  );
}