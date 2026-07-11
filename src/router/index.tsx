import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import Home from '@/pages/Home/Home';
import { PavimentosPage } from '@/pages/Pavimentos/PavimentosPage';
import { Prueba } from '@/pages/Prueba';
import Product from '@/pages/Product/Product'; // 👈 NUEVO
import { CategoryRoute } from '@/pages/Category/router/CategoryRoute';
import { Shop } from '@/pages/Shop/Shop';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },

       {
        path: 'coleccion/:category',
        element: <CategoryRoute />,
      },

      {
        path: 'pavimentos',
        element: <PavimentosPage />,
      },
      {
        path: 'prueba',
        element: <Prueba />,
      },

      {
        path: 'product/:id',
        element: <Product />,
      },

      {
        path: 'shop',
        element: <Shop />,
      }
    ],
  },
  // {
  //   element: <SnapLayout />,
  //   children: [
  //     {
  //       index: true,
  //       element: <Home />,
  //     },
  //   ],
  // },
]);