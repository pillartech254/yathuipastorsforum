import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { bylaws } from '@/lib/content';

export const metadata = { title: 'Membership' };

export default function Membership() {
  return (
    <>
      <PageHero title="Membership" lead="Who can join, and what the group asks of its members." />
      <section className="section">
        <div className="wrap two-col">
          <div>
            <h2>Group constitution and by-laws</h2>
            <ol className="rules">
              {bylaws.map((b) => <li key={b}>{b}</li>)}
            </ol>
          </div>
          <div>
            <h2>How to join</h2>
            <p>
              Online registration is coming soon. For now, call the Secretary or Chairperson to register and
              ask about the next meeting.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn dark">See contact numbers</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
