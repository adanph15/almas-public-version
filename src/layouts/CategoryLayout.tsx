import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Outlet } from "react-router-dom";
import { Suspense } from "react";

const CategoryLayout = () => {
    

}





const CategoryLayout2 = () => {
  return (
    <Suspense fallback="Loading...">
        <Outlet />
    </Suspense>
  );
};

export default CategoryLayout;