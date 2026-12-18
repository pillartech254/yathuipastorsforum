import Link from 'next/link';
import { about, objectives, activities, site } from '@/lib/content';

export default function Home() {
  return (
    <>
      <section className="hero home-hero">
        <div className="wrap hero-grid">
          <div>
            <h1>One body, many churches, <em>one Yathui.</em></h1>
            <p>
              Pastors and preachers from different denominations, standing together to serve one God, support
              one another and serve our community.
            </p>
            <div className="btn-row">
              <Link href="/membership" className="btn">Join the forum</Link>
              <Link href="/about" className="btn ghost">Who we are</Link>
            </div>
          </div>
          <dl className="hero-note">
            <dt>Founded</dt>
            <dd>{site.founded}, by ROSE KATITA- THE ACC, YATHUI DIVISION</dd>
            <dt>Where we serve</dt>
            <dd>{site.location}</dd>
            <dt>Registered with</dt>
            <dd>Sub-County Social Development Office, Mwala</dd>
          </dl>
        </div>
      </section>

      <section className="section home-pillars">
        <div className="wrap two-col">
          <div>
            <h2>Our vision</h2>
            <p className="statement">{about.vision}</p>
          </div>
          <div>
            <h2>Our mission</h2>
            <p>{about.mission}</p>
            <Link href="/about" className="btn dark">Read our story</Link>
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
