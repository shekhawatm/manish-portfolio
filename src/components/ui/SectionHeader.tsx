/**
 * Two-tone section heading: the title in full colour, the line after it muted,
 * read as one sentence. Left-aligned everywhere except hero and closing.
 * `label` stays in the content for the command menu; it is not shown here.
 */
export function SectionHeader({
  id,
  title,
  lead,
  aside,
}: {
  id: string;
  label?: string;
  title: string;
  lead?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <h2 id={`${id}-title`} className="max-w-[30ch] text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] md:text-[38px]">
        {title}
        {lead && <span className="font-normal text-muted"> {lead}</span>}
      </h2>
      {aside}
    </div>
  );
}
