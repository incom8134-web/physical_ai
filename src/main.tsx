import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import { LangProvider } from './i18n';
import './index.css';

declare global {
  interface Window {
    gtag?: (command: string, ...args: unknown[]) => void;
  }
}

const GA4_MEASUREMENT_ID = 'G-RXL7K3G8R6';

function hashRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '/';
}

// Pages are hash routes (#/education, #/updates ...), so report each hash change as a page view.
// The first page view is sent by gtag('config') in index.html, so only hash changes send an
// extra GA4 page view here (no duplicate on initial load).
function HashAnalytics() {
  const [route, setRoute] = useState(hashRoute);
  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = hashRoute();
      setRoute(nextRoute);
      window.gtag?.('config', GA4_MEASUREMENT_ID, { page_path: nextRoute });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return <Analytics route={route} path={route} />;
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LangProvider>
      <App />
      <HashAnalytics />
    </LangProvider>
  </React.StrictMode>,
);
