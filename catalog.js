/*
 * ADINK CREW — Katalog carousel
 * Dipanggil dari script.js dengan: import './catalog-carousel.js';
 */
function setupCatalogCarousel() {
  const gallery = document.getElementById('catalog-grid');
  if (!gallery || gallery.dataset.carouselObserverReady) return;
  gallery.dataset.carouselObserverReady = 'true';

  const css = document.createElement('style');
  css.textContent = `
    .contact-form .catalog-picker{min-width:0}
    .contact-form .catalog-carousel{position:relative;min-width:0}
    .contact-form .catalog-carousel-viewport{overflow:hidden;min-width:0}
    .contact-form .catalog-carousel-track{
      display:flex!important;flex-wrap:nowrap!important;gap:12px;
      overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;
      scroll-behavior:smooth;padding:2px 2px 10px;
      scrollbar-width:none;-ms-overflow-style:none;
    }
    .contact-form .catalog-carousel-track::-webkit-scrollbar{display:none}
    .contact-form .catalog-carousel-track>.catalog-card{
      flex:0 0 calc((100% - 24px)/3);width:calc((100% - 24px)/3);
      min-width:0;scroll-snap-align:start;margin:0;
    }
    .contact-form .catalog-carousel-track>.catalog-card img{
      width:100%;height:118px;object-fit:cover;
    }
    .contact-form .catalog-carousel-track>.catalog-card span{
      min-height:34px;padding:8px 9px;font-size:10px;line-height:1.4;
    }
    .contact-form .catalog-carousel-controls{
      display:flex;justify-content:flex-end;align-items:center;gap:7px;
      margin:0 0 9px;
    }
    .contact-form .catalog-carousel-controls small{
      margin:0 auto 0 0;color:#718096;font-size:10px;
    }
    .contact-form .catalog-arrow{
      display:grid;place-items:center;width:32px;height:32px;
      border:1px solid #cbd5dc;background:#fff;color:#173b5d;
      border-radius:50%;font-size:19px;line-height:1;cursor:pointer;
      transition:background .2s,color .2s,border-color .2s;
    }
    .contact-form .catalog-arrow:hover{background:#101f35;color:#fff;border-color:#101f35}
    .contact-form .catalog-arrow:disabled{opacity:.32;cursor:default}
    .contact-form .catalog-arrow:focus-visible{outline:2px solid #477fa8;outline-offset:2px}
    @media(max-width:680px){
      .contact-form .catalog-carousel-track{gap:9px}
      .contact-form .catalog-carousel-track>.catalog-card{flex-basis:78%;width:78%}
      .contact-form .catalog-carousel-track>.catalog-card img{height:150px}
      .contact-form .catalog-carousel-controls{margin-bottom:8px}
    }
  `;
  document.head.appendChild(css);

  function convertCards() {
    if (gallery.querySelector('.catalog-carousel')) return;
    const cards = [...gallery.querySelectorAll(':scope > .catalog-card')];
    if (!cards.length) return;

    const carousel = document.createElement('div');
    carousel.className = 'catalog-carousel';

    const controls = document.createElement('div');
    controls.className = 'catalog-carousel-controls';

    const hint = document.createElement('small');
    hint.textContent = 'Geser untuk melihat model lainnya';

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'catalog-arrow catalog-arrow-prev';
    prev.setAttribute('aria-label', 'Lihat model sebelumnya');
    prev.innerHTML = '&#8249;';

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'catalog-arrow catalog-arrow-next';
    next.setAttribute('aria-label', 'Lihat model berikutnya');
    next.innerHTML = '&#8250;';

    controls.append(hint, prev, next);

    const viewport = document.createElement('div');
    viewport.className = 'catalog-carousel-viewport';

    const track = document.createElement('div');
    track.className = 'catalog-carousel-track';
    cards.forEach(card => track.appendChild(card));
    viewport.appendChild(track);
    carousel.append(controls, viewport);
    gallery.replaceChildren(carousel);

    const step = () => {
      const card = track.querySelector('.catalog-card');
      return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 0) : track.clientWidth;
    };

    function updateButtons() {
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      const canScroll = max > 2;
      prev.hidden = next.hidden = !canScroll;
      hint.textContent = canScroll ? 'Geser atau gunakan tombol panah untuk melihat model lainnya' : 'Semua model ditampilkan';
    }

    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', updateButtons, { passive: true });
    window.addEventListener('resize', updateButtons);
    requestAnimationFrame(updateButtons);
  }

  const observer = new MutationObserver(() => {
    if (!gallery.querySelector('.catalog-carousel')) convertCards();
  });
  observer.observe(gallery, { childList: true });
  convertCards();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupCatalogCarousel, { once: true });
} else {
  setupCatalogCarousel();
}
