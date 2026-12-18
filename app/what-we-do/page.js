import PageHero from '@/components/PageHero';
import { objectives } from '@/lib/content';

export const metadata = { title: 'What we do' };

export default function WhatWeDo() {
  return (
    <>
      <PageHero
        className="what-we-do-hero"
        title="What we do"
        lead="The forum fosters unity among local clergy, promotes community development and advocates for Christian values in public life."
      />
      <section className="section what-we-do-section">
        <div className="wrap">
          <div className="what-we-do-intro">
            <span className="section-kicker">Our shared work</span>
            <h2>Faith in action, together.</h2>
            <p>Explore the ways our pastors serve one another and the wider community.</p>
          </div>
          <div className="grid cols-3 objective-grid">
            {objectives.map((o, index) => (
              <article className="item objective-card" key={o.title} style={{ '--card-index': index }}>
                <span className="objective-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
                <span className="objective-accent" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
