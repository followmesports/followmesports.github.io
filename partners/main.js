const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-state");
const nav = document.querySelector("#primary-nav");

const closeMenu = () => {
  if (menu) menu.checked = false;
};

menu?.addEventListener("change", () => {
  document.body.classList.toggle("menu-open", menu.checked);
});

nav?.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const onScroll = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 8);
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const links = [...(nav?.querySelectorAll("a[href^='#']") || [])];
const sections = links
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sections.length && "IntersectionObserver" in window) {
  const byId = new Map(links.map((link) => [link.getAttribute("href").slice(1), link]));
  const spy = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      for (const link of links) link.removeAttribute("aria-current");
      byId.get(visible.target.id)?.setAttribute("aria-current", "true");
    },
    { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] },
  );
  for (const section of sections) spy.observe(section);
}

if (!motionQuery.matches && "IntersectionObserver" in window) {
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  for (const el of reveals) revealObserver.observe(el);
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
}
