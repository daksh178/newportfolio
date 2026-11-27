import { Suspense, lazy } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./hooks/useTheme.js";
import { useLenis } from "./hooks/useLenis.js";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";
import RootLayout from "./layouts/RootLayout.jsx";

const Home = lazy(() => import("./pages/Home.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Projects = lazy(() => import("./pages/Projects.jsx"));
const ProjectDetails = lazy(() => import("./pages/ProjectDetails.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

function RouteFallback() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center" role="status" aria-live="polite">
      <div className="flex items-center gap-3">
        <span className="relative flex h-2 w-2">
          <span className="dn-pulse-ring absolute inset-0 rounded-full" />
          <span className="relative h-2 w-2 rounded-full bg-accent" />
        </span>
        <span className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
          Loading
        </span>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route element={<RootLayout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={<RouteFallback />}>
                <About />
              </Suspense>
            }
          />
          <Route
            path="/projects"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Projects />
              </Suspense>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <Suspense fallback={<RouteFallback />}>
                <ProjectDetails />
              </Suspense>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<RouteFallback />}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<RouteFallback />}>
                <NotFound />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  // Global smooth scrolling, disabled automatically for reduced-motion users.
  useLenis(true);

  return (
    <ThemeProvider>
      <ErrorBoundary>
        <HashRouter>
          <div className="dn-grain relative min-h-screen bg-bg text-ink antialiased">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
            >
              Skip to content
            </a>
            <AnimatedRoutes />
          </div>
        </HashRouter>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
