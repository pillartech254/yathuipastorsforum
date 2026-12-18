import Link from 'next/link';
import { nav } from '@/lib/content';
import LanguageTools from '@/components/LanguageTools';

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">
          Yathui <span>Pastors&rsquo;</span> Forum
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </nav>
        <details className="nav-mobile">
          <summary>Menu</summary>
          <div className="menu">
            {nav.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </div>
        </details>
        <LanguageTools />
      </div>
    </header>
  );
}
