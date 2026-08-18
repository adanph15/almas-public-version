import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home/Home';
import { CategoryRoute } from '@/pages/Category/router/CategoryRoute';
import Product from '@/pages/Product/Product';
import ErrorPage from '@/pages/ErrorPage/ErrorPage';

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
        element: <CategoryRoute />,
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