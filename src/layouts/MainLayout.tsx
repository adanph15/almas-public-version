import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import { useLayoutEffect } from "react";
import type { CSSProperties } from "react";

const layoutBackgroundStyle = {
  backgroundColor: "#0D0D0D",
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
} as CSSProperties;

export const PageLoader = () => (
  <div
    className="fixed inset-0 z-100 flex min-h-screen items-center justify-center bg-[#0D0D0D]"
    role="status"
    aria-label="Cargando página"
  >
    <div className="flex flex-col items-center gap-4">
      <div className="size-10 animate-spin rounded-full border-2 border-[#E9C886]/30 border-t-[#E9C886]" />
      <span className="text-xs uppercase tracking-[0.2em] text-[#E9C886]">
        Cargando
      </span>
    </div>
  </div>
);

const MainLayout = () => {
  const { pathname, hash } = useLocation();
  const navigation = useNavigation();

  useLayoutEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));

      if (target) {
        const topMargin = window.innerWidth < 640 ? 90 : 104;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - topMargin;
        const startPosition = window.scrollY;
        const distance = targetPosition - startPosition;
        const duration = 1200;
        const startTime = performance.now();

        const animateScroll = (currentTime: number) => {
          const progress = Math.min((currentTime - startTime) / duration, 1);
          const easedProgress = progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

          window.scrollTo(0, startPosition + distance * easedProgress);

          if (progress < 1) {
            requestAnimationFrame(animateScroll);
          }
        };

        requestAnimationFrame(animateScroll);
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      {navigation.state === "loading" && <PageLoader />}
      <div className="relative min-h-screen w-full overflow-visible text-stone-100" style={layoutBackgroundStyle}>
        <Header />
        <main className="page-enter">
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default MainLayout;