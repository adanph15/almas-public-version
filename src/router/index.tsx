import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home/Home';
import Product from '@/pages/Product/Product';
import ErrorPage from '@/pages/ErrorPage/ErrorPage';
import { CategoryPage } from '@/pages/Category/CategoryPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'coleccion/:slug',
        element: <CategoryPage />,
        errorElement: <ErrorPage />,
      },
      {
        path: 'producto/:slug',
        element: <Product />,
        errorElement: <ErrorPage />,
      },
    ],
  },
]);