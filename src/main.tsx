import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import './styles/index.css';

const baseUrl = import.meta.env.BASE_URL || '/';
const routerBasename = baseUrl === '/' ? '/' : baseUrl.replace(/\/+$/, '');

const rootElement = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={routerBasename}>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

const ssrRoute = rootElement.getAttribute('data-ssr-route');
const rawPath = window.location.pathname;
const strippedPath =
  routerBasename !== '/' && rawPath.startsWith(routerBasename)
    ? rawPath.slice(routerBasename.length) || '/'
    : rawPath;
const normalizedPath = strippedPath.replace(/\/+$/, '') || '/';

if (ssrRoute && ssrRoute === normalizedPath) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
