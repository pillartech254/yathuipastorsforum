import { createClient } from '@/lib/supabase/server';

export const metadata = { title: 'Admin', robots: { index: false } };
export const dynamic = 'force-dynamic';

const modules = [
  { name: 'Page content', note: 'Edit text on Home, About and other pages', phase: 'Phase 2' },
  { name: 'Images', note: 'Upload hero, leaders and gallery photos', phase: 'Phase 2' },
  { name: 'News posts', note: 'Publish announcements and reports', phase: 'Phase 3' },
  { name: 'Events', note: 'Add meetings, trainings and barazas', phase: 'Phase 3' },
  { name: 'Gallery', note: 'Create photo albums', phase: 'Phase 3' },
  { name: 'Leaders', note: 'Names, roles and photos of office bearers', phase: 'Phase 3' },
  { name: 'Membership applications', note: 'Review and export new members', phase: 'Phase 4' },
  { name: 'Messages', note: 'Read messages from the contact form', phase: 'Phase 4' },
];

export default async function AdminHome() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: admin } = await supabase.from('admins').select('role').eq('user_id', user.id).maybeSingle();

  return (
    <>
      <div className="admin-bar">
        <div className="wrap">
          <div>
            <strong>Admin</strong>
            <span className="badge">{admin?.role ?? 'admin'}</span>
            <div style={{ fontSize: '.9rem', color: 'var(--muted)' }}>{user.email}</div>
          </div>
          <form action="/admin/signout" method="post">
            <button className="btn dark" type="submit">Sign out</button>
          </form>
        </div>
      </div>
      <section className="section">
        <div className="wrap">
          <h1 style={{ fontSize: '2.2rem' }}>Welcome</h1>
          <p className="lead">You are signed in. The editing tools below will be switched on phase by phase.</p>
          <div className="grid cols-3">
            {modules.map((m) => (
              <div className="item" key={m.name}>
                <h3>{m.name} <span className="badge soon">{m.phase}</span></h3>
                <p>{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
