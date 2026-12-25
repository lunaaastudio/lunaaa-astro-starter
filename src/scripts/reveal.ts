/**
 * Fade sections in as they enter the viewport.
 *
 * The hiding state lives in CSS behind the `html.js` class so that content is
 * visible when JavaScript is unavailable, and the transition never flashes.
 */
const REVEAL_TARGETS = ".section-head, .card-grid, .library-filters, .skill-list";

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll<HTMLElement>(REVEAL_TARGETS).forEach((el) => observer.observe(el));
}
