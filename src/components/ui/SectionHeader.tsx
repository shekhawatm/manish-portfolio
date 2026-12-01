/** Mono label, one headline, one short line. Left-aligned everywhere except hero and closing. */
export function SectionHeader({
  id,
  label,
  title,
  lead,
  aside,
}: {
  id: string;
  label: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="measure">
        <p className="t-label">{label}</p>
        <h2 id={`${id}-title`} className="t-h2 mt-4">
          {title}
        </h2>
        {lead && <p className="mt-4 text-muted">{lead}</p>}
      </div>
      {aside}
    </div>
  );
}
