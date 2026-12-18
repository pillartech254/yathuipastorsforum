import Link from 'next/link';
import { about, objectives, activities, contacts, site } from '@/lib/content';

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap home-hero-content">
          <span className="eyebrow">Yathui, Machakos County</span>
          <h1>Together in Christ<br /><em>for Greater Impact</em></h1>
          <p>Pastors and preachers from different denominations, standing together to serve one God, support one another and serve our community.</p>
          <div className="btn-row">
            <Link href="/membership" className="btn">♟ &nbsp;Join the Forum &nbsp;→</Link>
            <Link href="/about" className="btn ghost">ⓘ &nbsp;Who we are</Link>
          </div>
        </div>
        <div className="hero-gold-edge" aria-hidden="true" />
      </section>

      <section className="section home-pillars">
        <div className="wrap home-feature-grid">
          <div className="feature-card">
            <span className="feature-icon" aria-hidden="true">◉</span><div><h2>Our Vision</h2>
            <p>{about.vision}</p></div>
          </div>
          <div className="feature-card">
            <span className="feature-icon" aria-hidden="true">◎</span><div><h2>Our Mission</h2>
            <p>{about.mission}</p>
            </div>
          </div>
          <div className="feature-card feature-about">
            <h2>About the Forum</h2><p>Preachers from many denominations, one shared calling.</p>
            <Link href="/about" className="btn">Learn More &nbsp;→</Link>
          </div>
        </div>
      </section>

      <section className="section alt home-commitments">
        <div className="wrap">
          <h2>What we do</h2>
          <p className="lead">Nine commitments guide the forum&rsquo;s work with pastors and with the community.</p>
          <div className="grid cols-3">
            {objectives.slice(0, 6).map((o) => (
              <div className="item home-card" key={o.title}>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <Link href="/what-we-do" className="btn dark">See all commitments</Link>
          </div>
        </div>
      </section>

      <section className="section home-activities">
        <div className="wrap">
          <h2>How members come together</h2>
          <div className="grid cols-2">
            {activities.map((a) => (
              <div className="item home-card" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="home-leadership">
        <div className="wrap">
          <h2>Contact Forum Leadership</h2>
          <p>For official inquiries, support and communication, reach our leadership team.</p>
          <div className="leadership-contact-grid">
            {['Chairperson', 'Treasurer', 'Secretary'].map((role) => {
              const contact = contacts.find((item) => item.role === role);
              const digits = contact.phone.replace(/\D/g, '');
              const tel = digits.startsWith('0') ? `254${digits.slice(1)}` : digits;
              return <div className="leadership-contact" key={role}><span className="contact-initial">{role[0]}</span><span><strong>{role}</strong><small>Forum leadership</small></span><a className="leadership-call" href={`tel:+${tel}`} aria-label={`Call ${role} at ${contact.phone}`}>Call</a></div>;
            })}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap">
          <h2>Are you a preacher in Yathui or Machakos?</h2>
          <p>Any preacher or preacher&rsquo;s assistant with a place of worship can join. Find out what membership asks of you.</p>
          <div className="btn-row">
            <Link href="/membership" className="btn">Membership requirements</Link>
            <Link href="/contact" className="btn ghost">Contact the officials</Link>
          </div>
        </div>
      </section>
    </>
  );
}
