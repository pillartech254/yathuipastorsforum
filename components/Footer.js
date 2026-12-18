import Link from 'next/link';
import { nav, contacts, site } from '@/lib/content';
import { CallButton } from '@/components/ContactActions';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-motto">Serving Together <span>✝</span> for the Glory of God</div>
      <div className="wrap">
        <div className="cols">
          <div>
            <h3>{site.name}</h3>
            <p>An interdenominational group of preachers in {site.location}, serving one God together since {site.founded}.</p>
          </div>
          <div>
            <h3>Pages</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href}>{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Call us</h3>
            <ul>
              {contacts.map((c) => (
                <li key={c.role} className="footer-contact-row"><span>{c.role}</span><CallButton phone={c.phone} role={c.role} className="footer-call" /></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="small">
          &copy; {new Date().getFullYear()} {site.name}. Non-political and non-profit. <Link href="/admin">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
