import { lazy, Suspense, type ComponentProps } from "react";
import type { LearnerHome as Home } from "./LearnerHome";

// The learner's space loads when a learner opens it, so the sign-in page stays a small download on low-end phones.
// The offline copy of the app keeps every part, so this works without a connection too.
const LazyHome = lazy(() => import("./LearnerHome").then(m => ({ default: m.LearnerHome })));

export function LearnerHome(props: ComponentProps<typeof Home>) {
  return <Suspense fallback={<section className="card"><p role="status">Getting it ready…</p></section>}><LazyHome {...props} /></Suspense>;
}
