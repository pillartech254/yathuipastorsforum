export default function PageHero({ title, lead, className = '' }) {
  return (
    <section className={`page-hero ${className}`.trim()}>
      <div className="wrap">
        <h1>{title}</h1>
        {lead ? <p>{lead}</p> : null}
      </div>
    </section>
  );
}
