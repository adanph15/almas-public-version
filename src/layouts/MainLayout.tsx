import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Outlet, useLocation, useNavigation } from "react-router-dom";
import { useLayoutEffect } from "react";
import type { CSSProperties } from "react";

const layoutBackgroundStyle = {
  "--gap": "5em",
  "--line": "1px",
  "--color": "rgba(233, 200, 134, 0.1)",
  backgroundColor: "#0D0D0D",
  backgroundImage:
    "linear-gradient(-90deg, transparent calc(var(--gap) - var(--line)), var(--color) calc(var(--gap) - var(--line) + 1px), var(--color) var(--gap)), linear-gradient(0deg, transparent calc(var(--gap) - var(--line)), var(--color) calc(var(--gap) - var(--line) + 1px), var(--color) var(--gap))",
  backgroundSize: "var(--gap) var(--gap)",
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
      <div className="min-h-screen w-full overflow-x-hidden text-stone-100" style={layoutBackgroundStyle}>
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