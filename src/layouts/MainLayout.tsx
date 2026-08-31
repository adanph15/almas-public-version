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
  const { pathname } = useLocation();
  const navigation = useNavigation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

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