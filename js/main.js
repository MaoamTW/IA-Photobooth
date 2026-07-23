// ============================================================
// Header : disparaît quand on descend, réapparaît quand on remonte
// ============================================================
(function () {
  const header = document.getElementById('site-header');
  if (!header) return;

  let lastScrollY = window.scrollY;
  let ticking = false;
  const SCROLL_THRESHOLD = 10; // évite un effet nerveux sur les micro-scrolls

  function updateHeader() {
    const currentScrollY = window.scrollY;
    const delta = currentScrollY - lastScrollY;

    if (currentScrollY < 80) {
      // Toujours visible tant qu'on est proche du haut de page
      header.classList.remove('header-hidden');
    } else if (Math.abs(delta) > SCROLL_THRESHOLD) {
      if (delta > 0) {
        header.classList.add('header-hidden'); // scroll vers le bas
      } else {
        header.classList.remove('header-hidden'); // scroll vers le haut
      }
    }

    lastScrollY = currentScrollY;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  });
})();

// ============================================================
// Footer : année courante
// ============================================================
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();

// ============================================================
// Emplacement réservé : prochaines évolutions du catalogue
// (organisation avancée, chargement progressif des 130 exemples).
// ============================================================
