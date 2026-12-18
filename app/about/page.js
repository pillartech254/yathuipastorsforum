import PageHero from '@/components/PageHero';
import { about } from '@/lib/content';

export const metadata = { title: 'About us' };

export default function About() {
  return (
    <>
      <PageHero title="About the forum" lead="Preachers from many denominations, one shared calling." />
      <section className="section about-story">
        <div className="wrap two-col">
          <div className="content-panel">
            <h2>Our story</h2>
            {about.background.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <div className="content-panel">
            <h2>Our mission</h2>
            <p>{about.mission}</p>
          </div>
        </div>
      </section>
      <section className="section alt about-vision">
        <div className="wrap">
          <h2>Our vision</h2>
          <p className="statement">{about.vision}</p>
        </div>
      </section>
      <section className="section about-values">
        <div className="wrap">
          <h2>What we hold to</h2>
          <p className="lead">{about.keyValues}</p>
          <div className="grid cols-3">
            {about.coreValues.map((v) => (
              <div className="item value-card" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
