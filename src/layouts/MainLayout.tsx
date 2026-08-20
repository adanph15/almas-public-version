import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ProductProvider, useProducts } from "@/context/ProductContext";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useLayoutEffect, useState } from "react";

const PageLoader = () => (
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

const MainContent = () => {
  const { pathname } = useLocation();
  const { loading: productsLoading } = useProducts();
  const [pageLoading, setPageLoading] = useState(true);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    setPageLoading(true);
  }, [pathname]);

  useEffect(() => {
    if (productsLoading) {
      return;
    }

    let cancelled = false;
    const images = Array.from(document.images);

    const imagesLoaded = Promise.all(
      images.map((image) => {
        if (image.complete) {
          return image.decode().catch(() => undefined);
        }

        return new Promise<void>((resolve) => {
          image.addEventListener("load", () => resolve(), { once: true });
          image.addEventListener("error", () => resolve(), { once: true });
        });
      }),
    );

    imagesLoaded.then(() => {
      if (!cancelled) {
        setPageLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pathname, productsLoading]);

  return (
    <>
      {pageLoading && <PageLoader />}
      <div className="min-h-screen bg-white text-stone-900 transition-colors duration-300 dark:bg-[#0D0D0D] dark:text-stone-100">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
};

const MainLayout = () => (
  <ProductProvider>
    <MainContent />
  </ProductProvider>
);

export default MainLayout;