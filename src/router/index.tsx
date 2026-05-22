import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Pavimentos from "@/pages/Pavimentos";
import MainLayout from "@/layouts/MainLayout";
import { Prueba } from '@/pages/Prueba';
// import Home from "../pages/Home";
// import About from "../pages/About";

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    // errorElement: <NotFound />,
    children: [
      {
        index: true, // "/"
        element: <App />,
      },
      {
        path: 'pavimentos',
        element: <Pavimentos />,
      },
      {
        path: 'prueba',
        element: <Prueba />,
      },

    ],
  },
]);