import { useEffect, useState } from 'react';
import config from '../config';
import Icon from '../components/Icon';
import { img } from '../components/common';

const { appName: APP, developerName: DEV, contactEmail: EMAIL } = config;

const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;
const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer">
    {children}
  </a>
);

const SUMMARY = [
  ['Game progress, coins, items and settings', 'Stored on your device', 'Runs the game', 'Required'],
  ['Cloud backup of your progress', 'Google Firebase, under a random anonymous ID', 'Restores your progress on a new device', 'Optional, off by default'],
  ['Gameplay and ad events', 'Google Analytics for Firebase', 'Improves levels and balances ads', 'Required'],
  ['Advertising ID, IP address and device info', 'Google AdMob', 'Shows and measures ads; prevents fraud', 'Personalised ads only with consent where required'],
];

const SECTIONS = [
  {
    id: 'overview',
    title: 'Overview',
    body: (
      <>
        <p>
          This Privacy Policy explains how {DEV} (“we”, “us”) handles information when you play
          the {APP} mobile game (the “Game”) or visit this website. We built {APP} to collect as
          little as possible: you never need an account, and we never ask for your name, email
          address, phone number, contacts, photos or precise location.
        </p>
        <p>
          The Game is free and supported by ads served by Google AdMob. It also uses Google Firebase
          for anonymous analytics, remote settings and an optional cloud backup. This policy
          describes what those services receive and the choices you have.
        </p>
      </>
    ),
  },
  {
    id: 'at-a-glance',
    title: 'At a glance',
    body: (
      <div className="table-wrap">
        <table className="ptable">
          <thead>
            <tr>
              <th>What</th>
              <th>Where it goes</th>
              <th>Why</th>
              <th>Your choice</th>
            </tr>
          </thead>
          <tbody>
            {SUMMARY.map((row) => (
              <tr key={row[0]}>
                {row.map((c, i) => (
                  <td key={i} data-label={['What', 'Where it goes', 'Why', 'Your choice'][i]}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="ptable__note">We do not sell your personal information.</p>
      </div>
    ),
  },
  {
    id: 'on-device',
    title: 'Information stored on your device',
    body: (
      <>
        <p>
          To run the Game, {APP} saves the following locally on your phone or tablet: level
          progress, stars and world restoration, your coin balance and the transaction ledger that
          records coin rewards and purchases, skins, shields and jump energy you own, daily reward
          and ad-limit counters, and your settings (language, audio, controls, graphics and
          accessibility options).
        </p>
        <p>
          This information stays on your device. It is not sent to us unless you turn on cloud
          backup (described below). You can erase it at any time with <b>Profile → Delete all my
          data</b>, or by uninstalling the Game.
        </p>
        <h4>Backup codes</h4>
        <p>
          The Profile screen can export your progress as a backup code that you can import on
          another device. The code is created on your device and is only shared if you choose to
          copy or send it somewhere yourself. Treat it like a save file: anyone with the code can
          import your progress.
        </p>
      </>
    ),
  },
  {
    id: 'cloud-backup',
    title: 'Optional cloud backup',
    body: (
      <>
        <p>
          Cloud backup is <b>off by default</b>. If you turn it on, the Game uses Firebase
          Authentication to create an <b>anonymous</b> account identified only by a random user ID.
          No name, email or social login is involved. Your game progress (such as levels, stars,
          coins and skins) is then stored in Google Firebase under that random ID so it can be
          restored.
        </p>
        <p>
          Using <b>Delete all my data</b> removes your progress from your device and deletes any
          cloud backup linked to it. If you uninstall the Game without deleting your data first, we
          cannot link the anonymous backup to you; contact us at <Mail /> and we will help where we
          can.
        </p>
      </>
    ),
  },
  {
    id: 'analytics',
    title: 'Analytics and remote settings',
    body: (
      <>
        <p>
          We use <b>Google Analytics for Firebase</b> to understand how the Game is played, for
          example which levels are started, completed or failed, and when ads are offered, watched or
          skipped. The events we send contain gameplay information only, never your name, email or
          other personal details.
        </p>
        <p>
          Like most mobile analytics tools, Firebase also automatically collects technical data
          such as an app-instance identifier, device model, operating system and app version,
          language, approximate country or region (derived from your IP address), and session
          information. Where permitted by your device settings and consent choices, it may also
          read your device's advertising identifier.
        </p>
        <p>
          We use <b>Firebase Remote Config</b> to adjust game and ad settings (for example ad limits)
          without releasing an update. To do this the Game sends a Firebase installation identifier
          and basic device information to Google.
        </p>
        <p>
          We use this information to fix bugs, balance difficulty and keep the ad experience fair. We
          only look at aggregated reports.
        </p>
      </>
    ),
  },
  {
    id: 'ads',
    title: 'Advertising',
    body: (
      <>
        <p>
          The Game shows ads through <b>Google AdMob</b>. Rewarded ads are always optional and only
          play when you choose them. Interstitial ads appear only after you win a level, never during
          your first levels, and are limited per session and per day.
        </p>
        <p>
          To serve and measure ads and to prevent fraud, Google may collect your device's advertising
          identifier (Android Advertising ID, or IDFA on iOS where permitted), IP address, device and
          app information, and how you interact with ads. Google may use this data to show ads that
          are more relevant to you (“personalised ads”), subject to your choices.
        </p>
        <h4>Consent</h4>
        <p>
          If you are in the European Economic Area, the United Kingdom or Switzerland, or anywhere
          else the law requires it, the Game shows Google's consent form when it starts. You can
          accept or decline personalised ads; if you decline, you may still see non-personalised
          ads. You can change your decision at any time through the <b>Ad privacy choices</b> option
          in the Game, which appears when it applies to your region.
        </p>
        <p>
          You can also reset your advertising ID or opt out of ads personalisation in your device
          settings (Android: <i>Settings → Google → Ads</i>; iOS: <i>Settings → Privacy &amp;
          Security → Tracking</i>).
        </p>
        <p>
          Learn more in{' '}
          <Ext href="https://policies.google.com/technologies/partner-sites">
            how Google uses information from apps that use its services
          </Ext>
          .
        </p>
      </>
    ),
  },
  {
    id: 'purchases',
    title: 'Purchases',
    body: (
      <p>
        Coins, skins, shields and jump energy are bought with in-game coins earned by playing. They
        have no real-world value. The Game does not currently offer purchases with real money. If we
        add them, payments will be handled entirely by Google Play or the Apple App Store; we will
        never see your payment details, and we will update this policy.
      </p>
    ),
  },
  {
    id: 'legal-bases',
    title: 'Legal bases (EEA & UK)',
    body: (
      <>
        <p>Where the GDPR or UK GDPR applies, we rely on:</p>
        <ul>
          <li>
            <b>Consent</b> for personalised advertising and, where required, for accessing
            information on your device for ads.
          </li>
          <li>
            <b>Performance of a contract</b> to provide the Game and, if you turn it on, cloud
            backup.
          </li>
          <li>
            <b>Legitimate interests</b> in keeping the Game stable, secure and enjoyable, including
            aggregated analytics, remote settings, non-personalised ads and fraud prevention.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share information with',
    body: (
      <>
        <p>We share information only with the service providers that make the Game work:</p>
        <ul>
          <li>
            <b>Google LLC / Google Ireland Ltd.</b>: Firebase (Analytics, Authentication, Remote
            Config, cloud storage) and AdMob. See the{' '}
            <Ext href="https://policies.google.com/privacy">Google Privacy Policy</Ext> and{' '}
            <Ext href="https://firebase.google.com/support/privacy">Privacy and Security in Firebase</Ext>.
          </li>
        </ul>
        <p>
          We may also disclose information if required by law, to protect the rights and safety of
          our players or others, or as part of a merger or sale of the Game, in which case this
          policy will continue to apply to your information.
        </p>
        <p>
          We do not sell personal information. Under some US state laws, using advertising
          identifiers for personalised ads may count as “sharing” for targeted advertising; you can
          opt out using the device settings above or the Game's ad privacy choices.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep information',
    body: (
      <ul>
        <li>
          <b>On-device data</b>: until you delete it in the Game or uninstall the Game.
        </li>
        <li>
          <b>Cloud backup</b>: until you use <b>Delete all my data</b> or ask us to delete it.
        </li>
        <li>
          <b>Analytics</b>: user-level event data is kept for a limited period according to our
          Google Analytics retention setting, at most 14 months; aggregated reports may be kept
          longer.
        </li>
        <li>
          <b>Advertising data</b>: retained by Google according to its own policies.
        </li>
      </ul>
    ),
  },
  {
    id: 'rights',
    title: 'Your rights and choices',
    body: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>access the personal information we hold about you, or receive a copy of it;</li>
          <li>correct or delete it;</li>
          <li>object to or restrict certain processing;</li>
          <li>withdraw consent at any time (this does not affect processing that already happened);</li>
          <li>opt out of the “sale” or “sharing” of personal information or targeted advertising;</li>
          <li>lodge a complaint with your local data protection authority.</li>
        </ul>
        <p>
          The fastest way to delete your data is <b>Delete all my data</b> in the Game. For anything
          else, email <Mail />. Because we don't collect names or emails, we may ask you for details
          that help us find your data (for example, your in-game player ID shown on the Profile
          screen). We will not discriminate against you for exercising your rights.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Children',
    body: (
      <>
        <p>
          {APP} is a family-friendly game that is suitable for all ages, but it is not directed
          primarily at children under 13. We do not knowingly collect personal information from
          children under 13 (or the equivalent minimum age in your country) for personalised
          advertising.
        </p>
        <p>
          If you are a parent or guardian and believe your child has provided personal information,
          contact us at <Mail /> and we will delete it. You can also use <b>Delete all my data</b> in
          the Game and limit ad tracking in the device settings.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    title: 'Security and international transfers',
    body: (
      <p>
        Data sent between the Game and Google's services is encrypted in transit. Google may process
        information on servers outside your country, including in the United States, using
        safeguards such as the European Commission's Standard Contractual Clauses. No method of
        storage or transmission is 100% secure, but we limit what we collect so there is little to
        protect in the first place.
      </p>
    ),
  },
  {
    id: 'website',
    title: 'This website',
    body: (
      <p>
        This website does not use cookies, analytics or advertising, and loads its fonts and images
        from its own server. Like any web server, our hosting provider may keep standard access
        logs (such as IP address, browser type and time of visit) for security and reliability.
      </p>
    ),
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    body: (
      <p>
        We may update this policy when the Game changes, for example if we add new features or
        services. We will change the “Last updated” date above and, for significant changes, let
        you know in the Game or on our store listing.
      </p>
    ),
  },
  {
    id: 'contact',
    title: 'Contact us',
    body: (
      <p>
        Questions or requests about privacy? Email <Mail />. We aim to reply within 30 days.
      </p>
    ),
  },
];

export default function Privacy() {
  const [current, setCurrent] = useState(SECTIONS[0].id);

  useEffect(() => {
    document.title = `Privacy Policy · ${APP}`;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setCurrent(visible[0].target.id);
      },
      { rootMargin: '-90px 0px -65% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const jump = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState({}, '', `#${id}`);
  };

  return (
    <main className="privacy">
      <section className="privacy__hero">
        <div className="container privacy__hero-inner">
          <div>
            <span className="pill pill--light">
              <Icon name="shield" size={16} /> Legal
            </span>
            <h1>Privacy Policy</h1>
            <p>
              The short version: no accounts, no names, no emails. Your progress stays on your phone
              unless you choose to back it up.
            </p>
            <span className="privacy__date">Last updated: {config.privacyLastUpdated}</span>
          </div>
          <img src={img('drippy/liquid_happy.png')} alt="" className="privacy__drippy" />
        </div>
        <div className="wave wave--hero" aria-hidden="true" />
      </section>

      <div className="container privacy__layout">
        <aside className="privacy__toc" aria-label="On this page">
          <span className="privacy__toc-title">On this page</span>
          <ol>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={(e) => jump(e, s.id)}
                  className={current === s.id ? 'is-active' : ''}
                  aria-current={current === s.id ? 'true' : undefined}
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </aside>

        <article className="privacy__body">
          {SECTIONS.map((s, i) => (
            <section key={s.id} id={s.id} className="psection">
              <h2>
                <span className="psection__n">{String(i + 1).padStart(2, '0')}</span>
                {s.title}
              </h2>
              {s.body}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
