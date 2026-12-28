import { lazy, Suspense, type ComponentProps } from "react";
import type { TeamHome as Home } from "./Home";
import type { LearnerPage as Page } from "./LearnerPage";

// The adults' screens bring the lesson catalogue and the characters with them, so they load after sign-in and the
// sign-in page stays a small download on low-end phones. The offline copy of the app keeps every part.
const LazyHome = lazy(() => import("./Home").then(m => ({ default: m.TeamHome })));
const LazyPage = lazy(() => import("./LearnerPage").then(m => ({ default: m.LearnerPage })));
const Loading = () => <section className="card"><p role="status">Getting it ready…</p></section>;

export const TeamHome = (props: ComponentProps<typeof Home>) => <Suspense fallback={<Loading />}><LazyHome {...props} /></Suspense>;
export const LearnerPage = (props: ComponentProps<typeof Page>) => <Suspense fallback={<Loading />}><LazyPage {...props} /></Suspense>;
