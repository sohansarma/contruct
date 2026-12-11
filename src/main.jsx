import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import { StoreProvider } from './lib/store.jsx';
import { I18nProvider } from './lib/i18n.jsx';
import App from './App.jsx';
import '@fontsource-variable/plus-jakarta-sans';
import './styles.css';

// The showcase build runs inside a sandboxed page that can't change its URL.
const Router = import.meta.env.VITE_ROUTER === 'memory' ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <I18nProvider>
        <StoreProvider>
          <App />
        </StoreProvider>
      </I18nProvider>
    </Router>
  </StrictMode>,
);
