import { useEffect, useRef, useState } from 'react';
import { Phone, Reveal, StoreButtons, Wordmark, img } from '../components/common';
import Icon from '../components/Icon';
import { Link } from '../router';

const shot = (name) => img(`screens/${name}.webp`);

/* ------------------------------------------------------------------ data */

const STATS = [
  ['60', 'handcrafted levels'],
  ['6', 'worlds to restore'],
  ['3', 'forms of water'],
  ['5', 'languages'],
];

const FORMS = [
  {
    key: 'liquid',
    name: 'Liquid',
    pose: 'liquid_idle',
    text: 'Flow through gaps, split into smaller droplets to cover more ground, then merge back together to grow strong again.',
  },
  {
    key: 'ice',
    name: 'Ice',
    pose: 'ice_cheer',
    text: 'Freeze into a sturdy block of ice when a puzzle needs something solid instead of something that splashes.',
  },
  {
    key: 'steam',
    name: 'Steam',
    pose: 'steam_happy',
    text: 'Evaporate into a wisp of steam and drift where an ordinary drop of water could never reach.',
  },
];

const WORLDS = [
  {
    id: 'desert',
    n: 1,
    name: 'The Lost Desert',
    theme: 'Movement, collecting, heat and splitting',
    level: '1. First Drop',
    blurb:
      'Sun-baked dunes and thirsty cacti. Learn to move, gather drops and survive the heat while the oasis waits to bloom again.',
    shot: 'desert',
    color: '#f5a524',
  },
  {
    id: 'underground',
    n: 2,
    name: 'Underground Journey',
    theme: 'Absorption, tunnels, sponges and roots',
    level: '14. Growing Roots',
    blurb:
      'Seep through soil and crystal caves. Feed thirsty roots, slip through tunnels and bring a hidden spring back to life.',
    shot: 'underground',
    color: '#8b5cf6',
  },
  {
    id: 'forest',
    n: 3,
    name: 'The Dying Forest',
    theme: 'Plant growth, rivers and wildlife',
    level: '25. Waterfall Ride',
    blurb:
      'Bare branches and silent rivers. Ride waterfalls and water the forest floor until the leaves and animals return.',
    shot: 'forest',
    color: '#22a55a',
  },
  {
    id: 'human',
    n: 4,
    name: 'The Human World',
    theme: 'Pipes, pumps and city waterworks',
    level: '35. Water Pump',
    blurb:
      'A busy city that forgot where its water comes from. Work your way through pumps, pipes and the city waterworks.',
    shot: 'human',
    color: '#64748b',
  },
  {
    id: 'ice',
    n: 5,
    name: 'Frozen Kingdom',
    theme: 'Snowy peaks and hidden crystals',
    level: '45. Snowy Mountain',
    blurb:
      'Glittering glaciers and snowy mountains. Brave the cold and hunt for the crystals hidden among the peaks.',
    shot: 'ice',
    color: '#38bdf8',
  },
  {
    id: 'clouds',
    n: 6,
    name: 'Above the Clouds',
    theme: 'Floating islands in the open sky',
    level: '55. Cloud Friends',
    blurb:
      'The final climb. Hop between floating islands high above Aquaria on the last stretch of Drippy’s journey.',
    shot: 'clouds',
    color: '#0ea5e9',
  },
];

const LANGS = [
  { code: 'en', label: 'English', native: 'English', home: 'home', play: 'desert' },
  { code: 'es', label: 'Spanish', native: 'Español', home: 'es_home', play: 'es_play' },
  { code: 'pt', label: 'Portuguese', native: 'Português', home: 'pt_home', play: 'pt_play' },
  { code: 'id', label: 'Indonesian', native: 'Bahasa Indonesia', home: 'id_home', play: 'id_play' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी', home: 'hi_home', play: 'hi_play' },
];

const GALLERY = [
  ['splash', 'Splash screen'],
  ['home', 'Home screen'],
  ['worlds', 'World map with six worlds'],
  ['levels', 'Level select in the Lost Desert'],
  ['desert', 'Playing in the desert'],
  ['split', 'Splitting and merging droplets'],
  ['underground', 'Underground crystal caves'],
  ['forest', 'The dying forest'],
  ['human', 'City waterworks'],
  ['ice', 'Frozen Kingdom'],
  ['clouds', 'Floating islands above the clouds'],
  ['victory', 'Level complete with three stars'],
  ['skins', 'Skins for Drippy'],
  ['shields', 'Shields in the shop'],
  ['energy', 'Jump energy packs'],
  ['profile', 'Player profile'],
];

/* --------------------------------------------------------------- sections */

function Bubbles({ count = 14 }) {
  const bubbles = useRef(
    Array.from({ length: count }, (_, i) => ({
      left: (i * 73) % 100,
      size: 8 + ((i * 37) % 26),
      dur: 9 + ((i * 13) % 10),
      delay: -((i * 29) % 18),
    }))
  ).current;
  return (
    <div className="bubbles" aria-hidden="true">
      {bubbles.map((b, i) => (
        <span
          key={i}
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__sky" aria-hidden="true">
        <div className="hero__rays" />
        <div className="cloud cloud--1" />
        <div className="cloud cloud--2" />
        <div className="cloud cloud--3" />
      </div>
      <Bubbles />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="pill pill--light">
            <Icon name="drop" size={16} /> A water puzzle platformer
          </span>
          <h1 className="hero__title">
            <Wordmark size="xl" />
            <span className="hero__tagline">Every drop matters.</span>
          </h1>
          <p className="hero__lead">
            Aquaria is drying up. Play as <strong>Drippy</strong>, a brave little droplet who
            splits, merges, freezes and evaporates through 60 levels to bring six worlds back to
            life.
          </p>
          <StoreButtons />
          <ul className="hero__stats">
            {STATS.map(([n, label]) => (
              <li key={label}>
                <b>{n}</b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__art">
          <Phone src={shot('home')} alt="Aquafinal home screen with Drippy" className="hero__phone hero__phone--main" eager />
          <Phone src={shot('split')} alt="Gameplay: splitting into two droplets in the desert" className="hero__phone hero__phone--back" tilt={8} eager />
          <img className="hero__drippy" src={img('drippy/liquid_cheer.png')} alt="" />
          <div className="chip chip--star" aria-hidden="true">
            <Icon name="star" size={18} /> 3 stars
          </div>
          <div className="chip chip--coin" aria-hidden="true">
            <span className="coin">$</span> +125
          </div>
        </div>
      </div>
      <div className="wave wave--hero" aria-hidden="true" />
    </section>
  );
}

function Story() {
  return (
    <section className="section story">
      <div className="container story__inner">
        <Reveal className="story__art">
          <Phone src={shot('onboarding')} alt="Story intro: Aquaria is drying up" tilt={-4} />
          <img className="story__sad" src={img('drippy/liquid_idle.png')} alt="" />
        </Reveal>
        <Reveal className="story__copy" delay={120}>
          <span className="eyebrow">The story</span>
          <h2>Rivers vanish. Forests wilt. The animals are thirsty.</h2>
          <p>
            Something has gone terribly wrong with the water of Aquaria. Only one droplet is small
            and stubborn enough to fix it. Guide Drippy from the scorching desert, down through the
            roots of the earth, across a polluted city and all the way up above the clouds.
          </p>
          <p>
            Every level you clear restores a little more of the world. Watch each scene turn greener,
            brighter and more alive as your restoration meter climbs to 100%.
          </p>
          <div className="restore-meter" role="img" aria-label="Example: Spring 40% restored">
            <div className="restore-meter__bar">
              <span style={{ width: '40%' }} />
            </div>
            <span className="restore-meter__label">Spring: 40% restored</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Forms() {
  return (
    <section className="section forms" id="forms">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">One drop, three forms</span>
          <h2>Change state. Change the rules.</h2>
          <p>
            Drippy is water, and water is versatile. Switch between liquid, ice and steam to solve
            puzzles that a single shape never could.
          </p>
        </Reveal>
        <div className="forms__grid">
          {FORMS.map((f, i) => (
            <Reveal key={f.key} className={`form-card form-card--${f.key}`} delay={i * 120}>
              <div className="form-card__stage">
                <img src={img(`drippy/${f.pose}.png`)} alt={`Drippy as ${f.name.toLowerCase()}`} />
              </div>
              <h3>{f.name}</h3>
              <p>{f.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Worlds() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const tabsRef = useRef([]);

  useEffect(() => {
    if (!auto || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setActive((a) => (a + 1) % WORLDS.length), 5000);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (i) => {
    setAuto(false);
    setActive(i);
  };

  const onKey = (e) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + WORLDS.length) % WORLDS.length;
    pick(next);
    tabsRef.current[next]?.focus();
  };

  const w = WORLDS[active];

  return (
    <section className="section worlds" id="worlds" style={{ '--world': w.color }}>
      <div className="container">
        <Reveal className="section-head section-head--light">
          <span className="eyebrow">Six worlds · 60 levels</span>
          <h2>From desert sand to open sky</h2>
          <p>
            Each world has its own scenery, its own mechanics and its own original soundtrack,
            composed to match its nature.
          </p>
        </Reveal>

        <div className="worlds__body">
          <div className="worlds__tabs" role="tablist" aria-label="Worlds" onKeyDown={onKey}>
            {WORLDS.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => (tabsRef.current[i] = el)}
                role="tab"
                id={`world-tab-${x.id}`}
                aria-selected={i === active}
                aria-controls="world-panel"
                tabIndex={i === active ? 0 : -1}
                className={`world-tab ${i === active ? 'is-active' : ''}`}
                style={{ '--c': x.color }}
                onClick={() => pick(i)}
              >
                <span className="world-tab__n">{x.n}</span>
                <span className="world-tab__text">
                  <b>{x.name}</b>
                  <small>{x.theme}</small>
                </span>
                {i === active && auto && <span className="world-tab__timer" key={active} />}
              </button>
            ))}
          </div>

          <div
            className="worlds__panel"
            id="world-panel"
            role="tabpanel"
            aria-labelledby={`world-tab-${w.id}`}
          >
            <div className="worlds__phone">
              {WORLDS.map((x, i) => (
                <Phone
                  key={x.id}
                  src={shot(x.shot)}
                  alt={`${x.name} gameplay`}
                  className={`worlds__shot ${i === active ? 'is-active' : ''}`}
                />
              ))}
            </div>
            <div className="worlds__info" key={w.id}>
              <span className="worlds__num">World {w.n}</span>
              <h3>{w.name}</h3>
              <p>{w.blurb}</p>
              <span className="pill pill--dark">
                <Icon name="drop" size={14} /> Level {w.level}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrapToggle() {
  const [revealed, setRevealed] = useState(false);
  return (
    <div className="trap-toggle">
      <div className="trap-toggle__frame">
        <img src={shot('trap_hidden')} alt="A level with a hidden ground trap" className={revealed ? '' : 'is-on'} loading="lazy" />
        <img src={shot('trap_revealed')} alt="The same level with the hidden trap revealed" className={revealed ? 'is-on' : ''} loading="lazy" />
      </div>
      <button className="btn btn--glass btn--sm" aria-pressed={revealed} onClick={() => setRevealed((r) => !r)}>
        <Icon name="eye" size={16} /> {revealed ? 'Hide the trap' : 'Reveal the hidden trap'}
      </button>
    </div>
  );
}

function Gameplay() {
  return (
    <section className="section gameplay" id="gameplay">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Gameplay</span>
          <h2>Small droplet. Big adventure.</h2>
          <p>
            Collect drops and crystals, water plants, open gates, push rocks and race the clock.
            Easy to pick up, with three-star challenges for completionists.
          </p>
        </Reveal>

        <div className="bento">
          <Reveal className="bento__card bento__card--split">
            <div className="bento__text">
              <span className="bento__icon"><Icon name="split" /></span>
              <h3>Split &amp; merge</h3>
              <p>
                Break into two droplets to press two switches at once, then merge back into one big
                drop to reach the pool. Some levels need teamwork with yourself.
              </p>
            </div>
            <Phone src={shot('split')} alt="Split, merge and swap buttons in action" className="bento__phone" />
          </Reveal>

          <Reveal className="bento__card bento__card--traps" delay={80}>
            <div className="bento__text">
              <span className="bento__icon"><Icon name="trap" /></span>
              <h3>Obstacle courses</h3>
              <p>Ground traps (some of them hidden), falling fire and hot stones all cost health. Watch your step.</p>
            </div>
            <TrapToggle />
          </Reveal>

          <Reveal className="bento__card bento__card--stars" delay={0}>
            <span className="bento__icon"><Icon name="star" /></span>
            <h3>Three-star challenges</h3>
            <p>Save enough water, finish under the time limit and find the hidden crystal to earn every star.</p>
            <img className="bento__shot" src={shot('levels')} alt="Level select with stars earned on each level" loading="lazy" />
          </Reveal>

          <Reveal className="bento__card bento__card--hint" delay={80}>
            <span className="bento__icon"><Icon name="bulb" /></span>
            <h3>Hints when you're stuck</h3>
            <p>After a few tries a free nudge appears. Want the full step-by-step walkthrough? It's there too.</p>
            <img className="bento__shot" src={shot('hint')} alt="The hint dialog" loading="lazy" />
          </Reveal>

          <Reveal className="bento__card bento__card--clock" delay={160}>
            <span className="bento__icon"><Icon name="clock" /></span>
            <h3>Beat the clock</h3>
            <p>Time limits from 45 seconds to 2 minutes, with a health bar, coin top-ups and a second chance when you're knocked out.</p>
            <img className="bento__shot" src={shot('failure')} alt="Knocked out: revive with coins or an optional ad" loading="lazy" />
          </Reveal>

          <Reveal className="bento__card bento__card--shop">
            <div className="bento__text">
              <span className="bento__icon"><Icon name="shield" /></span>
              <h3>Skins, shields &amp; super jumps</h3>
              <p>
                Spend the coins you earn on new looks, protective shields like Leaf Guard and
                Crystal Armor, and jump energy packs for super jumps. Skins are purely cosmetic and
                never change how Drippy plays.
              </p>
              <ul className="ticks">
                <li><Icon name="check" size={18} /> Every coin tracked in a ledger, so rewards are never paid twice</li>
                <li><Icon name="check" size={18} /> Swipe controls or on-screen buttons, your choice</li>
              </ul>
            </div>
            <div className="bento__phones">
              <Phone src={shot('skins')} alt="Skins shop" tilt={-6} />
              <Phone src={shot('shields')} alt="Shields shop" tilt={5} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FairPlay() {
  const items = [
    ['hand', 'Always your choice', 'Rewarded videos are opt-in: revive, add time, double your coins, open the daily chest or unlock a full hint.'],
    ['lock', 'Never in the first levels', 'No interstitial ads in your first five levels, and after that only after a win, never in the middle of a level.'],
    ['calendar', 'Strict daily limits', 'Breaks are spaced out with cooldowns and capped per session and per day, so the game always comes first.'],
    ['mute', 'Quiet when it matters', "Game sound mutes while an ad plays, and you're asked for consent where the law requires it."],
  ];
  return (
    <section className="section fair" id="fair-play">
      <div className="container fair__inner">
        <div className="fair__copy">
          <Reveal className="section-head section-head--left">
            <span className="eyebrow">Free to play, fair to play</span>
            <h2>Ads that respect your time</h2>
            <p>
              Aquafinal is free. We keep it that way with ads, but we've built them to stay out of
              your way.
            </p>
          </Reveal>
          <div className="fair__grid">
            {items.map(([icon, title, text], i) => (
              <Reveal key={title} className="fair__item" delay={i * 90}>
                <span className="fair__icon"><Icon name={icon} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="fair__art" delay={150}>
          <Phone src={shot('victory')} alt="Level complete screen offering to double coins with an optional ad" tilt={-5} />
          <Phone src={shot('chest')} alt="Daily chest offer" className="fair__phone2" tilt={6} />
          <div className="chip chip--gift" aria-hidden="true">
            <Icon name="gift" size={18} /> Daily chest: 40 coins
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Languages() {
  const [lang, setLang] = useState(0);
  const l = LANGS[lang];
  return (
    <section className="section langs">
      <div className="container langs__inner">
        <Reveal className="langs__copy">
          <span className="eyebrow">Plays in your language</span>
          <h2>Five languages, zero setup</h2>
          <p>
            Aquafinal follows your phone's language automatically, or you can pick another one any
            time in Settings.
          </p>
          <div className="langs__pills" role="radiogroup" aria-label="Preview language">
            {LANGS.map((x, i) => (
              <button
                key={x.code}
                role="radio"
                aria-checked={i === lang}
                className={`lang-pill ${i === lang ? 'is-active' : ''}`}
                onClick={() => setLang(i)}
                lang={x.code}
              >
                {x.native}
              </button>
            ))}
          </div>
          <p className="langs__hint">
            <Icon name="globe" size={16} /> Tap a language to preview the game in it.
          </p>
        </Reveal>
        <Reveal className="langs__art" delay={120}>
          <div className="langs__stack">
            {LANGS.map((x, i) => (
              <Phone
                key={x.code}
                src={shot(x.home)}
                alt={`Home screen in ${x.label}`}
                className={`langs__phone ${i === lang ? 'is-active' : ''}`}
              />
            ))}
          </div>
          <div className="langs__stack langs__stack--b">
            {LANGS.map((x, i) => (
              <Phone
                key={x.code}
                src={shot(x.play)}
                alt={`Level goals in ${x.label}`}
                className={`langs__phone ${i === lang ? 'is-active' : ''}`}
              />
            ))}
          </div>
          <span className="langs__label">{l.label}</span>
        </Reveal>
      </div>
    </section>
  );
}

function Everyone() {
  const a11y = [
    ['motion', 'Reduced motion'],
    ['contrast', 'High contrast'],
    ['gauge', 'Graphics quality'],
    ['camera', 'Camera look-ahead'],
    ['music', 'Separate music & sound volume'],
    ['hand', 'Swipe or button controls'],
  ];
  const data = [
    ['cloud', 'Optional cloud backup', 'Anonymous, with no account, name or email needed. Off unless you turn it on.'],
    ['key', 'Backup codes', 'Export your progress as a code and import it on a new phone.'],
    ['trash', 'Delete all my data', 'One button wipes your progress from the device and any cloud backup.'],
  ];
  return (
    <section className="section everyone">
      <div className="container everyone__grid">
        <Reveal className="panel panel--a11y">
          <span className="eyebrow">Made for everyone</span>
          <h2>Play your way</h2>
          <p>Comfort and accessibility options are built into Settings.</p>
          <ul className="feature-list">
            {a11y.map(([icon, label]) => (
              <li key={label}>
                <Icon name={icon} size={20} /> {label}
              </li>
            ))}
          </ul>
          <Phone src={shot('settings')} alt="Settings screen with audio, controls, graphics and accessibility options" className="panel__phone" />
        </Reveal>
        <Reveal className="panel panel--data" delay={120}>
          <span className="eyebrow">Your progress, your data</span>
          <h2>Private by design</h2>
          <p>Aquafinal works fully offline. Your progress lives on your phone unless you choose otherwise.</p>
          <ul className="data-list">
            {data.map(([icon, title, text]) => (
              <li key={title}>
                <span className="data-list__icon"><Icon name={icon} size={20} /></span>
                <div>
                  <b>{title}</b>
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/privacy" className="btn btn--blue btn--sm">
            Read our Privacy Policy <Icon name="arrow" size={18} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  return (
    <section className="section gallery" id="screens">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Screenshots</span>
          <h2>Take a look around Aquaria</h2>
        </Reveal>
      </div>
      <div className="gallery__wrap">
        <button className="gallery__nav gallery__nav--prev" onClick={() => scroll(-1)} aria-label="Previous screenshots">
          <Icon name="chevronL" />
        </button>
        <ul className="gallery__track" ref={track} tabIndex={0} aria-label="Screenshot gallery">
          {GALLERY.map(([name, alt]) => (
            <li key={name}>
              <figure>
                <Phone src={shot(name)} alt={alt} />
                <figcaption>{alt}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <button className="gallery__nav gallery__nav--next" onClick={() => scroll(1)} aria-label="Next screenshots">
          <Icon name="chevronR" />
        </button>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final">
      <Bubbles count={10} />
      <div className="container final__inner">
        <Reveal className="final__drippys">
          <img src={img('drippy/ice_happy.png')} alt="" />
          <img src={img('drippy/liquid_cheer.png')} alt="" className="is-main" />
          <img src={img('drippy/steam_cheer.png')} alt="" />
        </Reveal>
        <Reveal as="h2" delay={100}>Aquaria is waiting.</Reveal>
        <Reveal as="p" delay={180}>
          Bring the rivers back. Make the forest bloom. Every drop matters, and it starts with yours.
        </Reveal>
        <Reveal delay={260}>
          <StoreButtons />
        </Reveal>
      </div>
    </section>
  );
}

export default function Landing() {
  useEffect(() => {
    document.title = 'Aquafinal: Every drop matters.';
  }, []);
  return (
    <main>
      <Hero />
      <Story />
      <Forms />
      <Worlds />
      <Gameplay />
      <FairPlay />
      <Languages />
      <Everyone />
      <Gallery />
      <FinalCta />
    </main>
  );
}
