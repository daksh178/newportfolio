import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./hooks/useTheme.js";
import { useLenis } from "./hooks/useLenis.js";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";
import RootLayout from "./layouts/RootLayout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  // Global smooth scrolling, disabled automatically for reduced-motion users.
  useLenis(true);

  return (
    <ThemeProvider>
      <ErrorBoundary>
        <BrowserRouter>
          <div className="dn-grain relative min-h-screen bg-bg text-ink antialiased">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-[4px] focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
            >
              Skip to content
            </a>
            <AppRoutes />
          </div>
        </BrowserRouter>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
