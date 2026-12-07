/** Replays the springy "pop" on every `.logo-live` inside the clicked element. */
export function popLogo(el: Element | null) {
  if (!el) return;
  const targets = el.matches(".logo-live") ? [el] : Array.from(el.querySelectorAll(".logo-live"));
  for (const t of targets) {
    t.classList.remove("is-pop");
    void (t as HTMLElement).offsetWidth; // restart the animation
    t.classList.add("is-pop");
  }
}
