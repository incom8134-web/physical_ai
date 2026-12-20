import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import { LangProvider } from './i18n';
import './index.css';

function hashRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash.startsWith('/') ? hash : '/';
}

// Pages are hash routes (#/education, #/updates ...), so report each hash change as a page view.
function HashAnalytics() {
  const [route, setRoute] = useState(hashRoute);
  useEffect(() => {
    const onHashChange = () => setRoute(hashRoute());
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
