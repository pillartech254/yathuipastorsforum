import PageHero from '@/components/PageHero';
import { activities } from '@/lib/content';

export const metadata = { title: 'Activities' };

export default function Activities() {
  return (
    <>
      <PageHero title="Activities" lead="How members save, give and meet together through the year." />
      <section className="section">
        <div className="wrap grid cols-2">
          {activities.map((a) => (
            <div className="item" key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <h2>Events and news</h2>
          <p>Upcoming meetings, trainings, barazas and news from the forum will be posted here soon.</p>
        </div>
      </section>
    </>
  );
}
