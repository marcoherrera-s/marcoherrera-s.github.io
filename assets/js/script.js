// =============================================================
// Carrusel tipo Instagram
// =============================================================

document.addEventListener('DOMContentLoaded', () => {
  initCarousels();
  initIndice();
  initScroll();
});

// -------------------------------------------------------------
// Carrusel con indicadores tipo Instagram
// -------------------------------------------------------------
function initCarousels() {
  const carousels = document.querySelectorAll('ula');

  carousels.forEach((carousel) => {
    const items = carousel.querySelectorAll('lia');
    if (items.length <= 1) return;

    const indicatorsContainer = document.createElement('div');
    indicatorsContainer.className = 'carousel-indicators';

    items.forEach((item, index) => {
      const indicator = document.createElement('div');
      indicator.className = 'carousel-indicator';
      if (index === 0) indicator.classList.add('active');

      indicator.addEventListener('click', () => {
        items[index].scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      });

      indicatorsContainer.appendChild(indicator);
    });

    carousel.parentNode.insertBefore(indicatorsContainer, carousel.nextSibling);

    const indicators = indicatorsContainer.querySelectorAll('.carousel-indicator');

    const updateActiveIndicator = () => {
      const itemWidth = items[0].offsetWidth || 1;
      const activeIndex = Math.round(carousel.scrollLeft / itemWidth);
      indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === activeIndex);
      });
    };

    // requestAnimationFrame para evitar trabajo redundante en cada scroll event
    let ticking = false;
    carousel.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveIndicator();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    window.addEventListener('resize', updateActiveIndicator, { passive: true });
  });
}

// -------------------------------------------------------------
// Tiempo de lectura e índice (solo en entradas largas)
// -------------------------------------------------------------
function initIndice() {
  const content = document.querySelector('.franklin-content');
  if (!content || document.body.classList.contains('index')) return;
  const title = content.querySelector(':scope > h1');
  if (!title) return;

  const copy = content.cloneNode(true);
  copy.querySelectorAll('pre, script, style, .katex, .katex-display').forEach(el => el.remove());
  const words = copy.textContent.split(/\s+/).filter(Boolean).length;
  if (words < 300) return;

  const info = document.createElement('div');
  info.className = 'lectura';
  info.textContent = `~${Math.round(words / 50) * 50} palabras, unos ${Math.max(1, Math.round(words / 200))} min de lectura`;
  title.after(info);

  const headings = content.querySelectorAll(':scope > h2[id]');
  if (headings.length < 3) return;

  const nav = document.createElement('nav');
  nav.className = 'indice';
  nav.setAttribute('aria-label', 'Índice');
  nav.innerHTML = '<div class="indice-titulo">índice</div>';
  const list = document.createElement('ol');
  headings.forEach(h => {
    const link = document.createElement('a');
    link.href = '#' + h.id;
    link.innerHTML = (h.querySelector('a') || h).innerHTML;
    const item = document.createElement('li');
    item.appendChild(link);
    list.appendChild(item);
  });
  nav.appendChild(list);
  info.after(nav);
}

// -------------------------------------------------------------
// Animaciones atadas al scroll: --p (aparición del separador)
// -------------------------------------------------------------
function initScroll() {
  const items = document.querySelectorAll('.franklin-content hr');
  if (!items.length) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = v => Math.min(1, Math.max(0, v));
  let ticking = false;

  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    // Al final de la página ya no se puede bajar más: mostrar todo
    const atEnd = window.scrollY + vh >= document.documentElement.scrollHeight - 2;
    items.forEach(el => {
      if (reduce.matches) {
        el.style.removeProperty('--p');
        return;
      }
      const r = el.getBoundingClientRect();
      el.style.setProperty('--p', atEnd ? 1 : clamp((vh - r.top) / (vh * 0.35)).toFixed(3));
    });
  };

  const request = () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });
  window.addEventListener('load', request);
  if (reduce.addEventListener) reduce.addEventListener('change', request);
  update();
}
