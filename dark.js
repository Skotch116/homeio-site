// Home.io site: films play only while on screen, sections rise in once; nothing moves for people who turned motion off.
(() => {
  document.documentElement.classList.add('js');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => seen.observe(el));
  const films = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting && !still) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else { v.pause(); }
  }), { threshold: .15 });
  document.querySelectorAll('video.auto').forEach(v => { if (still) { v.removeAttribute('autoplay'); v.controls = !v.closest('.hero'); } films.observe(v); });
})();
