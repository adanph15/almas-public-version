import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Outlet, Link } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="bg-stone-950">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;