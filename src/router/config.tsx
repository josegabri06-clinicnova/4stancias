import { RouteObject } from 'react-router-dom';
import { lazy } from 'react';

const Home = lazy(() => import('../pages/home/page'));
const CasaNorias22 = lazy(() => import('../pages/casa-norias-22/page'));
const Moreras = lazy(() => import('../pages/moreras/page'));
const CasaBoutiqueCasino = lazy(() => import('../pages/casa-boutique-casino/page'));
const Recorrido3D = lazy(() => import('../pages/recorrido-3d/page'));
const AdminLogin = lazy(() => import('../pages/admin/login/page'));
const AdminDashboard = lazy(() => import('../pages/admin/dashboard/page'));
const AdminInquilinos = lazy(() => import('../pages/admin/inquilinos/page'));
const AdminPagos = lazy(() => import('../pages/admin/pagos/page'));
const AdminAlojamientos = lazy(() => import('../pages/admin/alojamientos/page'));
const AdminCalendario = lazy(() => import('../pages/admin/calendario/page'));
const AdminResenas = lazy(() => import('../pages/admin/resenas/page'));
const NotFound = lazy(() => import('../pages/NotFound'));
const PreguntasFrecuentes = lazy(() => import('../pages/preguntas-frecuentes/page'));
const PoliticaPrivacidad = lazy(() => import('../pages/politica-de-privacidad/page'));
const AvisoLegal = lazy(() => import('../pages/aviso-legal/page'));
const PoliticaCookies = lazy(() => import('../pages/politica-de-cookies/page'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/casa-norias-22',
    element: <CasaNorias22 />,
  },
  {
    path: '/moreras',
    element: <Moreras />,
  },
  {
    path: '/casa-boutique-casino',
    element: <CasaBoutiqueCasino />,
  },
  {
    path: '/recorrido-3d',
    element: <Recorrido3D />,
  },
  {
    path: '/recorrido-3d/:casa',
    element: <Recorrido3D />,
  },
  {
    path: '/preguntas-frecuentes',
    element: <PreguntasFrecuentes />,
  },
  {
    path: '/politica-de-privacidad',
    element: <PoliticaPrivacidad />,
  },
  {
    path: '/aviso-legal',
    element: <AvisoLegal />,
  },
  {
    path: '/politica-de-cookies',
    element: <PoliticaCookies />,
  },
  {
    path: '/admin',
    element: <AdminLogin />,
  },
  {
    path: '/admin/dashboard',
    element: <AdminDashboard />,
  },
  {
    path: '/admin/inquilinos',
    element: <AdminInquilinos />,
  },
  {
    path: '/admin/pagos',
    element: <AdminPagos />,
  },
  {
    path: '/admin/alojamientos',
    element: <AdminAlojamientos />,
  },
  {
    path: '/admin/calendario',
    element: <AdminCalendario />,
  },
  {
    path: '/admin/resenas',
    element: <AdminResenas />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
];

export default routes;
