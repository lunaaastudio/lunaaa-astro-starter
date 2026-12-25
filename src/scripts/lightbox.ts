/**
 * Image lightbox for the art galleries.
 *
 * Opens the shared <dialog> with the clicked thumbnail, and supports keyboard
 * activation plus backdrop dismissal.
 */
const lightbox = document.getElementById("artLightbox");

if (lightbox instanceof HTMLDialogElement) {
  const image = lightbox.querySelector<HTMLImageElement>(".lightbox-img");
  const caption = lightbox.querySelector<HTMLElement>(".lightbox-cap");
  const closeButton = lightbox.querySelector<HTMLButtonElement>(".lightbox-close");

  const open = (source: HTMLImageElement) => {
    if (image) {
      image.src = source.getAttribute("src") ?? "";
      image.alt = source.getAttribute("alt") ?? "";
    }
    if (caption) caption.textContent = source.getAttribute("alt") ?? "";
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
  };

  document.querySelectorAll<HTMLImageElement>(".art-zoom").forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => open(thumbnail));
    thumbnail.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(thumbnail);
      }
    });
  });

  closeButton?.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    const target = event.target as HTMLElement;
    if (target === lightbox || target.classList.contains("lightbox-inner")) lightbox.close();
  });
}
