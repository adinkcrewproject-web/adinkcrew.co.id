import Lenis from 'https://esm.sh/lenis@1.1.20';
import { animate, inView } from 'https://esm.sh/motion@11.11.13';
import { ADINK_CATALOG } from './catalog.js';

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

// Form konsultasi dengan katalog hasil pekerjaan ADINK CREW.
const categories = [
  ['kamar-tidur', 'Kamar Tidur'], ['kitchen-set', 'Kitchen Set'],
  ['ruang-tamu', 'Ruang Tamu & Keluarga'], ['ruang-makan', 'Ruang Makan'],
  ['ruang-kerja', 'Ruang Kerja & Kantor'], ['interior-komersial', 'Interior Komersial'],
  ['plafon', 'Plafon PVC & Gypsum'], ['furniture-custom', 'Furniture Custom']
];
const form = document.getElementById('inquiry-form');
if (form) {
  form.innerHTML = `
    <p class="form-title">CERITAKAN PROYEK ANDA</p>
    <div class="form-grid-two">
      <div class="form-field"><label for="customer-name">Nama</label><input id="customer-name" name="name" autocomplete="name" placeholder="Nama Anda" required></div>
      <div class="form-field"><label for="project-type">Kategori kebutuhan</label>
        <select id="project-type" name="type" required><option value="">Pilih kategori ruangan</option>${categories.map(([v,l]) => `<option value="${v}">${l}</option>`).join('')}<option value="lainnya">Lainnya</option></select>
      </div>
    </div>
    <section class="catalog-picker" aria-live="polite">
      <div class="catalog-heading"><div><span class="catalog-kicker">ADINK CREW PROJECT GALLERY</span><h3>Pilih model referensi</h3></div><span class="catalog-count" id="catalog-count">0 dipilih</span></div>
      <p class="catalog-help">Pilih satu atau beberapa hasil pekerjaan ADINK CREW yang paling sesuai. Pilihan ini opsional.</p>
      <div class="catalog-grid" id="catalog-grid"><div class="catalog-empty">Pilih kategori ruangan untuk melihat galeri model.</div></div>
    </section>
    <section class="dimension-block">
      <div class="dimension-title"><div><span class="catalog-kicker">UKURAN RUANGAN</span><h3>Berapa ukuran area Anda?</h3></div><span class="dimension-optional">Opsional</span></div>
      <div class="dimension-grid">
        <div><label for="room-length">Panjang (meter)</label><input id="room-length" name="length" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Contoh: 3.5"></div>
        <div><label for="room-width">Lebar (meter)</label><input id="room-width" name="width" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Contoh: 2.8"></div>
        <div><label for="room-height">Tinggi (meter)</label><input id="room-height" name="height" type="number" min="0" step="0.01" inputmode="decimal" placeholder="Contoh: 3"></div>
      </div><p class="dimension-note">Jika belum mengetahui ukuran pasti, bagian ini boleh dikosongkan.</p>
    </section>
    <div class="form-grid-two form-grid-details">
      <div class="form-field"><label for="project-location">Lokasi proyek</label><input id="project-location" name="location" autocomplete="address-level2" placeholder="Desa / kecamatan / kabupaten" required></div>
      <div class="form-field"><label for="project-notes">Catatan tambahan</label><textarea id="project-notes" name="notes" rows="2" placeholder="Kebutuhan, ide, material, atau anggaran"></textarea></div>
    </div>
    <button type="submit">Kirim konsultasi <span>↗</span></button>
    <small>Pesan dibuka melalui WhatsApp. Model terpilih disertai tautan foto agar tim ADINK CREW dapat melihat referensi yang Anda maksud. Data tidak disimpan di website.</small>`;

  const css = document.createElement('style');
  css.textContent = `
    /* Desktop: form lebih lebar dan beberapa isian dibuat sejajar agar tidak terlalu panjang. */
    @media(min-width:681px){
      .contact{grid-template-columns:minmax(280px,.78fr) minmax(520px,1.22fr);gap:6%;align-items:start}
      .contact-form{padding:30px 34px}
      .contact-form .form-title{margin:0 0 13px}
      .contact-form .form-grid-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}
      .contact-form .form-field{min-width:0}
      .contact-form .form-field label{display:block;margin:8px 0 5px}
      .contact-form .form-field input,.contact-form .form-field select,.contact-form .form-field textarea{min-width:0}
      .contact-form .catalog-picker,.contact-form .dimension-block{margin:15px 0 17px;padding:13px 0;border-top:1px solid rgba(16,31,53,.13);border-bottom:1px solid rgba(16,31,53,.13)}
      .contact-form .catalog-help,.contact-form .dimension-note{margin:6px 0 10px}
      .contact-form .catalog-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
      .contact-form .catalog-card img{height:92px}
      .contact-form .catalog-card span{padding:7px 8px;font-size:10px}
      .contact-form .dimension-grid{margin-top:8px}
      .contact-form .dimension-grid label{display:block;margin:6px 0 4px}
      .contact-form .dimension-grid input{padding:9px;font-size:11px}
      .contact-form .form-grid-details{gap:12px}
      .contact-form .form-grid-details textarea{height:42px;min-height:42px;resize:vertical}
      .contact-form button{margin-top:13px;padding:13px 15px}
      .contact-form small{margin-top:8px}
    }
    .contact-form .catalog-heading,.contact-form .dimension-title{display:flex;align-items:flex-end;justify-content:space-between;gap:12px}
    .contact-form .catalog-kicker{display:block;font-size:9px;letter-spacing:1.5px;font-weight:700;color:#718096;margin-bottom:6px}
    .contact-form .catalog-heading h3,.contact-form .dimension-title h3{font:600 18px/1.3 Manrope,sans-serif;color:#101f35;margin:0}
    .contact-form .catalog-count,.contact-form .dimension-optional{font-size:10px;color:#637286;white-space:nowrap}
    .contact-form .catalog-help,.contact-form .dimension-note{font-size:11px;line-height:1.65;color:#718096}
    .contact-form .catalog-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    .contact-form .catalog-empty{grid-column:1/-1;padding:22px 15px;background:#f3f5f6;color:#718096;font-size:11px;line-height:1.6;text-align:center}
    .contact-form .catalog-card{position:relative;display:block;min-width:0;border:1px solid #dce2e7;background:#fff;cursor:pointer;transition:border-color .2s,box-shadow .2s}
    .contact-form .catalog-card:has(input:checked){border-color:#1c4e79;box-shadow:0 0 0 1px #1c4e79}
    .contact-form .catalog-card input{position:absolute;top:9px;right:9px;z-index:2;width:18px;height:18px;margin:0;accent-color:#173b5d}
    .contact-form .catalog-card img{display:block;width:100%;object-fit:cover;background:#edf0f2}
    .contact-form .catalog-card span{display:block;line-height:1.4;font-weight:600;color:#203247}
    .contact-form .dimension-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:14px}
    .contact-form .dimension-grid label{font-size:10px}.contact-form .dimension-grid input{min-width:0;width:100%;box-sizing:border-box}
    @media(max-width:680px){
      .contact-form .form-grid-two{display:block}
      .contact-form .form-grid-details .form-field{display:block}
      .contact-form .catalog-grid{gap:8px}
      .contact-form .catalog-card img{height:100px}
      .contact-form .catalog-card span{font-size:10px;padding:8px}
      .contact-form .dimension-grid{gap:7px}
    }
  `;
  document.head.appendChild(css);

  const categorySelect = form.querySelector('#project-type');
  const gallery = form.querySelector('#catalog-grid');
  const count = form.querySelector('#catalog-count');
  const chosen = new Map();
  const updateCount = () => { count.textContent = `${chosen.size} dipilih`; };

  function renderGallery(category) {
    chosen.clear(); updateCount();
    if (!category || category === 'lainnya') {
      gallery.innerHTML = '<div class="catalog-empty">Pilih kategori ruangan untuk melihat galeri model.</div>'; return;
    }
    const models = Array.isArray(ADINK_CATALOG[category]) ? ADINK_CATALOG[category] : [];
    if (!models.length) {
      gallery.innerHTML = '<div class="catalog-empty">Galeri kategori ini sedang disiapkan. Anda tetap dapat mengirim konsultasi tanpa memilih model.</div>'; return;
    }
    gallery.innerHTML = models.map((model, i) => {
      const id = String(model.id || `${category}-${i+1}`).replace(/[^a-zA-Z0-9_-]/g, '');
      const title = String(model.title || `Model ${i+1}`).replace(/[<>&"]/g, '');
      const image = String(model.image || '');
      return `<label class="catalog-card"><input type="checkbox" value="${id}" data-title="${title}" data-image="${image.replace(/"/g,'&quot;')}" aria-label="Pilih ${title}"><img src="${image}" alt="${title}" loading="lazy" decoding="async"><span>${title}</span></label>`;
    }).join('');
    gallery.querySelectorAll('input[type="checkbox"]').forEach(input => input.addEventListener('change', () => {
      if (input.checked) chosen.set(input.value, { title: input.dataset.title, image: input.dataset.image });
      else chosen.delete(input.value);
      updateCount();
    }));
  }
  categorySelect.addEventListener('change', () => renderGallery(categorySelect.value));

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const category = categories.find(([value]) => value === data.get('type'))?.[1] || 'Lainnya';
    const dimensions = [
      data.get('length') ? `Panjang: ${data.get('length')} m` : '',
      data.get('width') ? `Lebar: ${data.get('width')} m` : '',
      data.get('height') ? `Tinggi: ${data.get('height')} m` : ''
    ].filter(Boolean).join(' | ');
    const modelLines = [...chosen.values()].map((model, i) => `${i+1}. ${model.title}\n   Foto model: ${new URL(model.image, window.location.href).href}`);
    const message = [
      'Halo ADINK CREW Furniture, saya ingin konsultasi proyek.', '',
      `Nama: ${String(data.get('name') || '').trim()}`,
      `Kategori: ${category}`,
      `Lokasi proyek: ${String(data.get('location') || '').trim()}`,
      dimensions ? `Ukuran ruangan: ${dimensions}` : 'Ukuran ruangan: Belum diukur',
      modelLines.length ? `\nModel referensi yang saya pilih:\n${modelLines.join('\n')}` : '\nModel referensi: Belum memilih model',
      String(data.get('notes') || '').trim() ? `\nCatatan: ${String(data.get('notes')).trim()}` : ''
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/628812514725?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  inView('.service-row', ({ target }) => animate(target, { opacity: [0, 1], y: [28, 0] }, { duration: .75, easing: [0.22, 1, 0.36, 1] }), { margin: '0px 0px -10% 0px' });
  inView('.work', ({ target }) => animate(target, { opacity: [0, 1], scale: [.985, 1] }, { duration: .65, easing: 'ease-out' }), { margin: '0px 0px -8% 0px' });
  document.querySelectorAll('.nav-cta,.contact-whatsapp,.floating-wa').forEach(el => {
    el.addEventListener('pointerenter', () => animate(el, { y: -3 }, { duration: .18 }));
    el.addEventListener('pointerleave', () => animate(el, { y: 0 }, { duration: .22 }));
  });
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll('.reveal-words').forEach(heading => {
      const plain = heading.textContent.trim().split(/\s+/);
      heading.innerHTML = plain.map(word => `<span class="word-wrap"><span class="word">${word}</span></span>`).join(' ');
      gsap.from(heading.querySelectorAll('.word'), { yPercent: 115, opacity: 0, duration: .85, stagger: .045, ease: 'power3.out', scrollTrigger: { trigger: heading, start: 'top 82%' } });
    });
    gsap.to('.hero-image', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.utils.toArray('.service-visual img,.work img,.statement-image').forEach(image => gsap.fromTo(image, { y: 18 }, { y: -18, ease: 'none', scrollTrigger: { trigger: image, start: 'top bottom', end: 'bottom top', scrub: true } }));
  }
  const lenis = new Lenis({ duration: 1.08, smoothWheel: true, wheelMultiplier: .9, touchMultiplier: 1.1 });
  if (window.gsap) {
    gsap.ticker.add(time => lenis.raf(time * 1000)); gsap.ticker.lagSmoothing(0);
    if (window.ScrollTrigger) lenis.on('scroll', () => window.ScrollTrigger.update());
  } else { const raf = time => { lenis.raf(time); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
} else document.documentElement.classList.add('reduced-motion');
