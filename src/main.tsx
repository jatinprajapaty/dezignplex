import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import App from './App';
import './styles/fonts.css';
import './styles/base.css';
import './styles/sections.css';
import './styles/pages.css';
import './styles/responsive.css';

// The hosted preview can't use real URL paths, so it builds with an in-memory router (VITE_MEMORY_ROUTER=1).
const Router = import.meta.env.VITE_MEMORY_ROUTER ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
