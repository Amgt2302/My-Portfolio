// Chargé dans le <head> : le thème enregistré s'applique avant le premier affichage.
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

try {
  root.classList.toggle("dark", localStorage.getItem("theme") === "dark");
} catch {}

addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);

  $("#theme-toggle").addEventListener("click", () => {
    const theme = root.classList.toggle("dark") ? "dark" : "light";
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  });

  // Barre de progression et bouton retour
  const progress = $("#scroll-progress");
  const backToTop = $("#back-to-top");
  const onScroll = () => {
    const max = root.scrollHeight - root.clientHeight;
    progress.style.transform = `scaleX(${max > 0 ? root.scrollTop / max : 0})`;
    backToTop.classList.toggle("show", root.scrollTop > 400);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener("click", () => scrollTo({ top: 0 }));

  // Apparition au scroll
  if (!reduceMotion) {
    const reveal = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-visible");
        reveal.unobserve(target);
      }
    }, { threshold: 0.15 });

    document.querySelectorAll("section, footer").forEach((el) => {
      el.classList.add("reveal");
      reveal.observe(el);
    });
  }

  // Lien de navigation actif
  const links = document.querySelectorAll("nav a");
  const spy = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      links.forEach((link) => link.classList.toggle("active", link.hash === `#${target.id}`));
    }
  }, { rootMargin: "-45% 0px -50% 0px" });

  links.forEach((link) => spy.observe($(link.hash)));
});
