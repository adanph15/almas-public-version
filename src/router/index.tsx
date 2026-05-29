import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import SnapLayout from '@/layouts/SnapLayout';

import Home from '@/pages/Home/Home';
import Hero from '@/pages/Hero/Hero';
import { PavimentosPage } from '@/pages/Pavimentos/PavimentosPage';
import { Prueba } from '@/pages/Prueba';
import Product from '@/pages/Product/Product'; // 👈 NUEVO

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/2', element: <Hero /> },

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
    ],
  },

  {
    element: <SnapLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
]);