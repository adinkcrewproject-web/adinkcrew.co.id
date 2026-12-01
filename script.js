import Lenis from 'https://esm.sh/lenis@1.1.20';
import { animate, inView, stagger } from 'https://esm.sh/motion@11.11.13';

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

const form = document.getElementById('inquiry-form');
form?.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const message = [
    'Halo ADINK CREW Furniture, saya ingin konsultasi.',
    '',
    `Nama: ${String(data.get('name') || '').trim()}`,
    `Kebutuhan: ${String(data.get('type') || '').trim()}`,
    `Lokasi proyek: ${String(data.get('location') || '').trim()}`,
    String(data.get('notes') || '').trim() ? `Detail: ${String(data.get('notes')).trim()}` : ''
  ].filter(Boolean).join('\n');
  window.open(`https://wa.me/628812514725?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  // Motion handles small UI and card entrances.
  inView('.service-row', ({ target }) => {
    animate(target, { opacity: [0, 1], y: [28, 0] }, { duration: .75, easing: [0.22, 1, 0.36, 1] });
  }, { margin: '0px 0px -10% 0px' });
  inView('.work', ({ target }) => {
    animate(target, { opacity: [0, 1], scale: [.985, 1] }, { duration: .65, easing: 'ease-out' });
  }, { margin: '0px 0px -8% 0px' });
  document.querySelectorAll('.nav-cta,.contact-whatsapp,.floating-wa').forEach(el => {
    el.addEventListener('pointerenter', () => animate(el, { y: -3 }, { duration: .18 }));
    el.addEventListener('pointerleave', () => animate(el, { y: 0 }, { duration: .22 }));
  });

  // GSAP + ScrollTrigger handle editorial typography and image parallax.
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.reveal-words').forEach(heading => {
      const text = heading.innerHTML;
      const plain = heading.textContent.trim().split(/\\s+/);
      heading.innerHTML = plain.map(word => `<span class="word-wrap"><span class="word">${word}</span></span>`).join(' ');
      gsap.from(heading.querySelectorAll('.word'), {
        yPercent: 115, opacity: 0, duration: .85, stagger: .045, ease: 'power3.out',
        scrollTrigger: { trigger: heading, start: 'top 82%' }
      });
    });
    gsap.to('.hero-image', {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.utils.toArray('.service-visual img,.work img,.statement-image').forEach(image => {
      gsap.fromTo(image, { y: 18 }, {
        y: -18, ease: 'none',
        scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }
  // Lenis smooth scrolling, synchronized with GSAP when available.
  const lenis = new Lenis({ duration: 1.08, smoothWheel: true, wheelMultiplier: .9, touchMultiplier: 1.1 });
  if (window.gsap) {
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    if (window.ScrollTrigger) lenis.on('scroll', () => window.ScrollTrigger.update());
  } else {
    const raf = time => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
} else {
  document.documentElement.classList.add('reduced-motion');
}
