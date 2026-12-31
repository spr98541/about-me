import { inject } from '@vercel/analytics';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { site } from './content';
import './theme.css';
import './styles.css';

// The preview copy on GitHub Pages has no analytics endpoint, so only Vercel builds report visits.
if (import.meta.env.PROD && site.analytics && !window.location.hostname.endsWith('github.io')) {
  inject();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
