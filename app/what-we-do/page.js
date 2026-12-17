import PageHero from '@/components/PageHero';
import { objectives } from '@/lib/content';

export const metadata = { title: 'What we do' };

export default function WhatWeDo() {
  return (
    <>
      <PageHero
        title="What we do"
        lead="The forum fosters unity among local clergy, promotes community development and advocates for Christian values in public life."
      />
      <section className="section">
        <div className="wrap grid cols-3">
          {objectives.map((o) => (
            <div className="item" key={o.title}>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
