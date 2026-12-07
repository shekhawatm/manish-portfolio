/**
 * A key number. It used to count up on scroll; now it simply shows the final value,
 * so the page stays still and calm.
 */
export function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  return (
    <span className="tnum">
      {to}
      {suffix}
    </span>
  );
}
