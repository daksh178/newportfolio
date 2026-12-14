import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/common/Navbar.jsx";
import PortfolioNoticeMarquee from "../components/common/PortfolioNoticeMarquee.jsx";
import Footer from "../components/common/Footer.jsx";
import ScrollProgress from "../components/common/ScrollProgress.jsx";
import { ScrollTrigger } from "../utils/animations.js";

/** App shell: navigation, routed content, footer, scroll restoration. */
export default function RootLayout() {
  const { pathname } = useLocation();

  // Scroll restoration on route change (Lenis-aware).
  useEffect(() => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const id = window.setTimeout(() => ScrollTrigger.refresh(), 260);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <PortfolioNoticeMarquee />
      <Navbar />
      <ScrollProgress />
      <div id="main-content" className="flex-1 pt-[96px]">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}
