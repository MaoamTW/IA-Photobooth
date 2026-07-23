// ============================================================
// Apparition légère des sections pendant le scroll. Amélioration
// progressive uniquement : la classe "reveal" n'est ajoutée que
// si ce script s'exécute, donc sans JavaScript tout reste visible
// normalement — rien n'est jamais masqué par défaut dans le HTML/CSS.
// ============================================================
(function () {
  if (!('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll(
    '.intro .container, .section-head, .contact-wrapper, .footer-inner'
  );
  if (!targets.length) return;

  targets.forEach(function (el) { el.classList.add('reveal'); });

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(function (el) { observer.observe(el); });
})();
