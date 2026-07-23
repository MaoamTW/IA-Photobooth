// ============================================================
// Construit les galeries des 3 catégories à partir de
// TRANSFORMATIONS (voir js/transformations-data.js), gère la
// bascule Avant / Après, et affiche les exemples progressivement
// (bouton "Voir plus") pour rester fluide même avec ~130 photos.
// ============================================================
(function () {

  // Nombre d'exemples affichés au départ, puis ajoutés à chaque clic
  // sur "Voir plus". Un peu réduit sur téléphone pour garder un premier
  // chargement rapide et un défilement raisonnable.
  const isNarrowScreen = window.matchMedia('(max-width: 640px)').matches;
  const INITIAL_VISIBLE = isNarrowScreen ? 4 : 6;
  const LOAD_STEP = isNarrowScreen ? 4 : 6;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function createGalleryItem(item) {
    const label = item.label || item.id;

    const wrapper = document.createElement('div');
    wrapper.className = 'gallery-item';

    const thumb = document.createElement('div');
    thumb.className = 'gallery-thumb';
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('tabindex', '0');
    thumb.setAttribute('aria-pressed', 'false');
    thumb.setAttribute('data-label', label);
    thumb.setAttribute('aria-label', label + " — afficher l'après");

    const beforeImg = document.createElement('img');
    beforeImg.className = 'thumb-img thumb-before';
    beforeImg.src = item.before;
    beforeImg.alt = 'Avant — ' + label;
    beforeImg.loading = 'lazy';

    const afterImg = document.createElement('img');
    afterImg.className = 'thumb-img thumb-after';
    afterImg.src = item.after;
    afterImg.alt = 'Après — ' + label;
    afterImg.loading = 'lazy';

    const indicator = document.createElement('span');
    indicator.className = 'thumb-indicator';
    indicator.setAttribute('data-state-label', '');
    indicator.setAttribute('aria-hidden', 'true');
    indicator.textContent = 'Avant';

    thumb.append(beforeImg, afterImg, indicator);

    const caption = document.createElement('p');
    caption.className = 'gallery-caption';
    caption.textContent = label;

    wrapper.append(thumb, caption);
    return wrapper;
  }

  function toggleThumb(thumb) {
    const isAfter = thumb.classList.toggle('is-after');
    thumb.setAttribute('aria-pressed', isAfter ? 'true' : 'false');
    const stateLabel = thumb.querySelector('[data-state-label]');
    if (stateLabel) {
      stateLabel.textContent = isAfter ? 'Après' : 'Avant';
    }
    const baseLabel = thumb.getAttribute('data-label') || '';
    thumb.setAttribute('aria-label', baseLabel + (isAfter ? " — revenir à l'avant" : " — afficher l'après"));
  }

  // Construit une galerie : affiche un premier lot d'exemples, puis
  // ajoute progressivement le reste au clic sur "Voir plus". Seuls les
  // exemples déjà révélés existent réellement dans la page.
  function initGalleryGrid(grid, items) {
    let visibleCount = 0;

    function appendNext(count) {
      const nextCount = Math.min(visibleCount + count, items.length);
      const newlyAdded = [];

      for (let i = visibleCount; i < nextCount; i++) {
        const el = createGalleryItem(items[i]);
        grid.appendChild(el);
        newlyAdded.push(el);
      }
      visibleCount = nextCount;

      // Apparition en fondu, légèrement décalée d'une carte à l'autre.
      // Double requestAnimationFrame : laisse le navigateur peindre
      // l'état initial (invisible) avant de déclencher la transition.
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          newlyAdded.forEach(function (el, index) {
            if (!prefersReducedMotion) {
              el.style.transitionDelay = Math.min(index * 40, 200) + 'ms';
            }
            el.classList.add('is-visible');
          });
        });
      });
    }

    appendNext(INITIAL_VISIBLE);

    if (visibleCount >= items.length) {
      return; // tout est déjà affiché, pas besoin de bouton
    }

    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.type = 'button';
    loadMoreBtn.className = 'load-more-btn';
    loadMoreBtn.textContent = 'Voir plus';
    loadMoreBtn.setAttribute('aria-label', "Afficher plus d'exemples de cette catégorie");

    loadMoreBtn.addEventListener('click', function () {
      appendNext(LOAD_STEP);
      if (visibleCount >= items.length) {
        loadMoreBtn.remove(); // il n'y a plus rien à charger
      }
    });

    grid.insertAdjacentElement('afterend', loadMoreBtn);
  }

  function renderGalleries() {
    const grids = document.querySelectorAll('.gallery-grid[data-category]');
    const allItems = (typeof TRANSFORMATIONS !== 'undefined' && Array.isArray(TRANSFORMATIONS))
      ? TRANSFORMATIONS
      : [];

    grids.forEach(function (grid) {
      const category = grid.getAttribute('data-category');
      const items = allItems.filter(function (item) {
        return item.category === category;
      });

      grid.innerHTML = '';

      if (items.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'gallery-empty';
        empty.textContent = 'Exemples à venir pour cette catégorie.';
        grid.appendChild(empty);
        return;
      }

      initGalleryGrid(grid, items);

      // Un seul écouteur par galerie (délégation), valable pour tous les
      // exemples déjà affichés et ceux révélés plus tard via "Voir plus"
      grid.addEventListener('click', function (event) {
        const thumb = event.target.closest('.gallery-thumb');
        if (thumb && grid.contains(thumb)) toggleThumb(thumb);
      });

      grid.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const thumb = event.target.closest('.gallery-thumb');
        if (thumb && grid.contains(thumb)) {
          event.preventDefault();
          toggleThumb(thumb);
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', renderGalleries);
})();
