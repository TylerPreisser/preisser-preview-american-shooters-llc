const categoryLinks = document.querySelectorAll(".category-strip a");
const sections = [...document.querySelectorAll("[id]")].filter((section) =>
  ["top", "catalog", "featured", "visit", "contact"].includes(section.id),
);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;
    const activeId = visible.target.id;
    categoryLinks.forEach((link) => {
      link.toggleAttribute("aria-current", activeId === "catalog" && link.getAttribute("href") === "#catalog");
    });
  },
  { rootMargin: "-35% 0px -50% 0px", threshold: [0.15, 0.35, 0.6] },
);

sections.forEach((section) => observer.observe(section));

/* preisser-watermark:fa59819b-3408-4c4e-a515-177895a8e5bc */
