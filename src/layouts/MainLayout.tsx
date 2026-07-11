import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ProductProvider } from "@/context/ProductContext";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <ProductProvider>
      <div className="min-h-screen bg-white text-stone-900 transition-colors duration-300 dark:bg-[#0D0D0D] dark:text-stone-100">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
      </div>
    </ProductProvider>
  );
};

export default MainLayout;