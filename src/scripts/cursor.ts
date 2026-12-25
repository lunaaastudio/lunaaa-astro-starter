/**
 * Custom cursor: a soft purple ring that follows the pointer.
 *
 * Pointer devices only, and never on the dark theme.
 */
const ring = document.querySelector<HTMLElement>(".cursor-ring");

if (
  ring &&
  !document.body.classList.contains("theme-dark") &&
  window.matchMedia("(hover:hover) and (pointer:fine)").matches
) {
  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;
  let targetX = x;
  let targetY = y;
  let shown = false;

  window.addEventListener("mousemove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    if (!shown) {
      shown = true;
      ring.classList.add("is-visible");
      x = targetX;
      y = targetY;
    }
  });

  window.addEventListener("mouseleave", () => ring.classList.remove("is-visible"));
  window.addEventListener("mouseenter", () => {
    if (shown) ring.classList.add("is-visible");
  });

  const loop = () => {
    x += (targetX - x) * 0.18;
    y += (targetY - y) * 0.18;
    ring.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  document.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
  });
}
