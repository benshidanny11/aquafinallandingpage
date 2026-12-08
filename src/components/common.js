import { useEffect, useRef, useState } from 'react';
import config from '../config';
import { Link, usePathname } from '../router';

export const img = (path) => `${process.env.PUBLIC_URL}/img/${path}`;

export function Wordmark({ size = 'md' }) {
  return (
    <span className={`wordmark wordmark--${size}`} aria-label={config.appName}>
      {config.appName.toUpperCase()}
    </span>
  );
}

export function Phone({ src, alt, className = '', tilt = 0, eager = false }) {
  return (
    <div className={`phone ${className}`} style={{ '--tilt': `${tilt}deg` }}>
      <div className="phone__screen">
        <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} draggable="false" />
      </div>
      <span className="phone__notch" aria-hidden="true" />
    </div>
  );
}

/** Adds the `in` class once the element scrolls into view. */
export function useReveal() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, ...rest }) {
  const [ref, shown] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

const PlayGlyph = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="store-btn__glyph">
    <path d="M4 2.8v18.4c0 .7.8 1.1 1.4.7l15.4-9.2c.6-.3.6-1.1 0-1.4L5.4 2.1C4.8 1.7 4 2.1 4 2.8z" />
  </svg>
);

const AppleGlyph = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="store-btn__glyph">
    <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.6-1.1-1.7-2.9-1.9-3.5-1.9-1.5-.2-2.9.9-3.7.9-.8 0-1.9-.9-3.2-.8-1.6 0-3.1 1-4 2.4-1.7 3-.4 7.4 1.2 9.8.8 1.2 1.8 2.5 3 2.4 1.2 0 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.1-1.2 2.9-2.4.9-1.3 1.3-2.7 1.3-2.7s-2.5-1-2.5-4.1zM14 5.5c.7-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.5-.6.7-1.2 1.8-1 2.9 1.1.1 2.1-.6 2.8-1.4z" />
  </svg>
);

export function StoreButtons({ compact = false }) {
  return (
    <div className={`store-btns ${compact ? 'store-btns--compact' : ''}`}>
      <a className="btn btn--gold store-btn" href={config.playStoreUrl} target="_blank" rel="noreferrer">
        <PlayGlyph />
        <span>
          <small>Get it on</small>
          Google Play
        </span>
      </a>
      {config.appStoreUrl ? (
        <a className="btn btn--glass store-btn" href={config.appStoreUrl} target="_blank" rel="noreferrer">
          <AppleGlyph />
          <span>
            <small>Download on the</small>
            App Store
          </span>
        </a>
      ) : (
        <span className="btn btn--glass store-btn is-soon" aria-label="iPhone version coming soon">
          <AppleGlyph />
          <span>
            <small>Coming soon to</small>
            iPhone &amp; iPad
          </span>
        </span>
      )}
    </div>
  );
}

const NAV = [
  ['Worlds', '/#worlds'],
  ['Gameplay', '/#gameplay'],
  ['Fair ads', '/#fair-play'],
  ['Screens', '/#screens'],
];

export function Nav() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`nav ${scrolled || path !== '/' ? 'nav--solid' : ''} ${open ? 'nav--open' : ''}`}>
      <div className="nav__inner container">
        <Link to="/" className="nav__brand" onClick={close}>
          <img src={img('drippy/liquid_happy.png')} alt="" width="34" height="34" />
          <Wordmark size="sm" />
        </Link>
        <button
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="sr-only">Menu</span>
          <i />
          <i />
          <i />
        </button>
        <nav id="nav-links" className="nav__links">
          {NAV.map(([label, to]) => (
            <Link key={to} to={to} onClick={close}>
              {label}
            </Link>
          ))}
          <Link to="/privacy" onClick={close} aria-current={path === '/privacy' ? 'page' : undefined}>
            Privacy
          </Link>
          <a className="btn btn--gold btn--sm" href={config.playStoreUrl} target="_blank" rel="noreferrer">
            Play free
          </a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__wave" aria-hidden="true" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <Wordmark size="sm" />
          <p>
            A water puzzle platformer about one small droplet and a world worth saving.
          </p>
        </div>
        <nav className="footer__links" aria-label="Footer">
          <Link to="/#worlds">Worlds</Link>
          <Link to="/#gameplay">Gameplay</Link>
          <Link to="/#screens">Screenshots</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <a href={`mailto:${config.contactEmail}`}>Contact</a>
        </nav>
      </div>
      <div className="container footer__legal">
        <span>
          © {year} {config.developerName}. All rights reserved.
        </span>
        <span>Google Play is a trademark of Google LLC. Apple and App Store are trademarks of Apple Inc.</span>
      </div>
    </footer>
  );
}
