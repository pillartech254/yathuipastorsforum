import Link from 'next/link';
import { nav } from '@/lib/content';
import LanguageTools from '@/components/LanguageTools';

export default function Header() {
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap topbar-inner">
          <span>⌖ &nbsp;Yathui, Machakos County, Kenya</span><i aria-hidden="true" />
          <a href="mailto:yathuipastorsforum@gmail.com">✉ &nbsp;yathuipastorsforum@gmail.com</a><i aria-hidden="true" />
          <a href="tel:+254711218498">☎ &nbsp;+254 711 218 498</a>
        </div>
      </div>
      <div className="verse-marquee" aria-label="Bible verse, Psalm 133 verse 1">
        <strong className="verse-label">A WORD FOR UNITY</strong>
        <div className="verse-window"><span>“Behold, how good and how pleasant it is for brethren to dwell together in unity!” &nbsp;— Psalm 133:1 (KJV)</span></div>
      </div>
      <div className="wrap header-main">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden="true">✝</span>
          <span className="brand-copy"><strong>Yathui Pastors&rsquo; Forum</strong><small>One Body, Many Churches</small></span>
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          <Link href="/" className="nav-home">Home</Link>
          {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
        <details className="nav-mobile">
          <summary>Menu</summary>
          <div className="menu">
            <Link href="/">Home</Link>
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </div>
        </details>
        <Link className="donate-button" href="/contact"><span aria-hidden="true">♥</span><span>Donate</span></Link>
        <LanguageTools />
      </div>
    </header>
  );
}
