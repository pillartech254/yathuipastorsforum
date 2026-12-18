import PageHero from '@/components/PageHero';
import { contacts, site } from '@/lib/content';

export const metadata = { title: 'Contact' };

export default function Contact() {
  return (
    <>
      <PageHero title="Contact us" lead={`Call any of the officials. We serve ${site.location}.`} />
      <section className="section contact-content">
        <div className="wrap two-col">
          <div>
            <h2>Call the officials</h2>
            <ul className="contact-list">
              {contacts.map((c) => (
                <li key={c.role}>
                  <span>{c.role}</span>
                  <a href={`tel:${c.phone.replace(/\s/g, '')}`}>{c.phone}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Send a message</h2>
            <p>An online message form is coming soon. Until then, please call.</p>
          </div>
        </div>
      </section>
    </>
  );
}
