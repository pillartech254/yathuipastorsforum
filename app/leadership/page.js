import PageHero from '@/components/PageHero';
import { officeBearers, contacts } from '@/lib/content';

export const metadata = { title: 'Leadership' };

export default function Leadership() {
  return (
    <>
      <PageHero title="Leadership" lead="The committee is accountable to the members and transparent in how it serves them." />
      <section className="section leadership-team">
        <div className="wrap">
          <h2>Office bearers</h2>
          <div className="roles">
            {officeBearers.map((r, i) => (
              <div className="role leadership-card" key={r + i} style={{ '--card-index': i }}>
                <div className="photo-slot">Photo to be added</div>
                <strong>{r}</strong>
                <span>Name to be added</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section alt leadership-contacts">
        <div className="wrap">
          <h2>Reach the officials</h2>
          <ul className="contact-list">
            {contacts.map((c) => (
              <li key={c.role}>
                <span>{c.role}</span>
                <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
