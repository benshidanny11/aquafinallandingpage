import { useEffect, useState } from 'react';

// A tiny history-based router: the site has two pages, so a full routing
// library would be overkill. Hosts need an SPA fallback (see public/_redirects).

const EVENT = 'aquafinal:navigate';

export function navigate(to) {
  const url = new URL(to, window.location.origin);
  const samePage = url.pathname === window.location.pathname;
  window.history.pushState({}, '', url.pathname + url.hash);
  if (!samePage) window.dispatchEvent(new Event(EVENT));
  if (url.hash) {
    scrollToHash(url.hash, samePage ? 'smooth' : 'auto');
  } else {
    window.scrollTo({ top: 0, behavior: samePage ? 'smooth' : 'auto' });
  }
}

export function scrollToHash(hash, behavior = 'smooth') {
  // Wait a frame so a freshly rendered page has its sections in the DOM.
  requestAnimationFrame(() => {
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) el.scrollIntoView({ behavior, block: 'start' });
  });
}

export function usePathname() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    window.addEventListener(EVENT, update);
    return () => {
      window.removeEventListener('popstate', update);
      window.removeEventListener(EVENT, update);
    };
  }, []);
  return path;
}

export function Link({ to, onClick, children, ...rest }) {
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
