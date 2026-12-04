const waveSeparators = document.querySelectorAll("[data-wave]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (waveSeparators.length && !reducedMotion.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-drawing");
      currentObserver.unobserve(entry.target);
    }
  }, {
    rootMargin: "0px 0px -12% 0px",
    threshold: 0.2
  });

  waveSeparators.forEach((separator) => observer.observe(separator));
}
