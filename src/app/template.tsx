/** Page transitions: a simple 200ms fade on every navigation (off with reduced motion). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade flex-1">{children}</div>;
}
