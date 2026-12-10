/*
 * ADINK CREW — Carousel katalog horizontal.
 * Import file ini dari script.js: import './catalog-carousel.js';
 */
function installCatalogCarousel() {
  const gallery = document.getElementById('catalog-grid');
  if (!gallery || gallery.dataset.carouselReady) return;
  gallery.dataset.carouselReady = '1';

  const style = document.createElement('style');
  style.textContent = `
    .contact-form .catalog-carousel{position:relative;min-width:0}
    .contact-form .catalog-carousel-track{display:flex!important;flex-wrap:nowrap!important;gap:12px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:2px 2px 10px;scrollbar-width:none}
    .contact-form .catalog-carousel-track::-webkit-scrollbar{display:none}
    .contact-form .catalog-carousel-track>.catalog-card{flex:0 0 calc((100% - 24px)/3);width:calc((100% - 24px)/3);min-width:0;scroll-snap-align:start;margin:0}
    .contact-form .catalog-carousel-track>.catalog-card img{display:block;width:100%;height:118px;object-fit:cover}
    .contact-form .catalog-carousel-track>.catalog-card span{display:block;min-height:34px;padding:8px 9px;font-size:10px;line-height:1.4}
    .contact-form .catalog-carousel-controls{display:flex;align-items:center;justify-content:flex-end;gap:7px;margin:0 0 9px}
    .contact-form .catalog-carousel-hint{margin:0 auto 0 0!important;font-size:10px!important;color:#718096}
    .contact-form .catalog-arrow{display:grid;place-items:center;width:32px;height:32px;border:1px solid #cbd5dc;background:#fff;color:#173b5d;border-radius:50%;font-size:20px;line-height:1;cursor:pointer}
    .contact-form .catalog-arrow:hover{background:#101f35;color:#fff}
    .contact-form .catalog-arrow:disabled{opacity:.3;cursor:default}
    @media(max-width:680px){.contact-form .catalog-carousel-track{gap:9px}.contact-form .catalog-carousel-track>.catalog-card{flex-basis:78%;width:78%}.contact-form .catalog-carousel-track>.catalog-card img{height:150px}}
  `;
  document.head.appendChild(style);

  function build() {
    if (gallery.querySelector('.catalog-carousel')) return;
    const cards = [...gallery.querySelectorAll(':scope > .catalog-card')];
    if (!cards.length) return;

    const shell = document.createElement('div');
    shell.className = 'catalog-carousel';
    const controls = document.createElement('div');
    controls.className = 'catalog-carousel-controls';
    const hint = document.createElement('small');
    hint.className = 'catalog-carousel-hint';
    hint.textContent = 'Geser untuk melihat model lainnya';
    const prev = document.createElement('button');
    prev.type = 'button'; prev.className = 'catalog-arrow'; prev.setAttribute('aria-label','Model sebelumnya'); prev.innerHTML = '&#8249;';
    const next = document.createElement('button');
    next.type = 'button'; next.className = 'catalog-arrow'; next.setAttribute('aria-label','Model berikutnya'); next.innerHTML = '&#8250;';
    controls.append(hint,prev,next);

    const track = document.createElement('div');
    track.className = 'catalog-carousel-track';
    cards.forEach(card => track.appendChild(card));
    shell.append(controls,track);
    gallery.replaceChildren(shell);

    const move = direction => {
      const card = track.querySelector('.catalog-card');
      const gap = parseFloat(getComputedStyle(track).gap) || 0;
      track.scrollBy({left: direction * ((card?.getBoundingClientRect().width || track.clientWidth) + gap),behavior:'smooth'});
    };
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      const show = max > 2;
      prev.hidden = next.hidden = !show;
      hint.textContent = show ? 'Geser atau tekan panah untuk melihat model lainnya' : 'Model tersedia';
    };
    prev.addEventListener('click',()=>move(-1));
    next.addEventListener('click',()=>move(1));
    track.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    requestAnimationFrame(update);
  }

  const observer = new MutationObserver(() => {
    if (!gallery.querySelector('.catalog-carousel')) build();
  });
  observer.observe(gallery,{childList:true});
  build();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',installCatalogCarousel,{once:true});
else installCatalogCarousel();
