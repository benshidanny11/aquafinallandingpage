import { useEffect } from 'react';
import { Footer, Nav } from './components/common';
import Landing from './pages/Landing';
import Privacy from './pages/Privacy';
import { scrollToHash, usePathname } from './router';

const normalise = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p).toLowerCase();

export default function App() {
  const path = normalise(usePathname());
  const isPrivacy = path === '/privacy' || path === '/privacy-policy';

  // Honour deep links such as /#worlds or /privacy#ads on first load.
  useEffect(() => {
    if (window.location.hash) scrollToHash(window.location.hash, 'auto');
  }, []);

  return (
    <>
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <div id="content">{isPrivacy ? <Privacy /> : <Landing />}</div>
      <Footer />
    </>
  );
}
