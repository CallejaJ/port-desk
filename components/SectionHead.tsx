/** Eyebrow, title and lead paragraph shared by every section. */
export default function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <div className="section-head" data-tour="section-head">
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="section-title">{title}</h1>
      <p className="section-sub">{lead}</p>
    </div>
  );
}
