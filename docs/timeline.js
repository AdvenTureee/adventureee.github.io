const items = Array.from(document.querySelectorAll(".timeline__item"));

if (items.length) {
  let scheduled = false;

  const updateTimeline = () => {
    const marker = window.innerHeight * 0.42;
    let activeIndex = -1;
    let closestDistance = Infinity;

    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const distance = Math.abs((rect.top + rect.bottom) / 2 - marker);
      if (distance < closestDistance) {
        closestDistance = distance;
        activeIndex = index;
      }
    });

    if (activeIndex === -1) {
      const lastItem = items.at(-1);
      if (lastItem.getBoundingClientRect().bottom < marker) activeIndex = items.length - 1;
    }

    items.forEach((item, index) => {
      const date = item.querySelector(".timeline__date");
      if (!date) return;
      const current = index === activeIndex;
      date.classList.toggle("is-current", current);

      if (current) date.setAttribute("aria-current", "step");
      else date.removeAttribute("aria-current");
    });
  };

  const scheduleUpdate = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      updateTimeline();
      scheduled = false;
    });
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  updateTimeline();
}
