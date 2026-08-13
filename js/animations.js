/* ==========================================================================
   RUSHÉ — animations.js
   Lenis smooth scroll + GSAP scroll-triggered reveals.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Lenis smooth scroll ---------- */
  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.1, easing: t => 1 - Math.pow(1 - t, 3), smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.gsap && window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(time => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Hero entrance ---------- */
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  if (document.querySelector('.hero-title')) {
    heroTl
      .from('.hero-media img', { scale: 1.22, duration: 1.6, ease: 'power2.out' }, 0)
      .from('.hero-eyebrow', { opacity: 0, y: 16, duration: .7 }, .2)
      .from('.hero-title', { opacity: 0, y: 40, duration: 1 }, .3)
      .from('.hero-tagline', { opacity: 0, y: 20, duration: .8 }, .55)
      .from('.hero-sub', { opacity: 0, y: 16, duration: .7 }, .7)
      .from('.hero-actions .btn', { opacity: 0, y: 16, stagger: .1, duration: .6 }, .85);
  }
  if (document.querySelector('.page-hero')) {
    gsap.from('.page-hero .reveal-in', { opacity: 0, y: 24, duration: .8, stagger: .1, ease: 'power3.out' });
  }

  /* ---------- Generic scroll reveals ---------- */
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.fromTo(el, { opacity: 0, y: 26 }, {
      opacity: 1, y: 0, duration: .8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* ---------- Section heads ---------- */
  gsap.utils.toArray('.section-head').forEach(el => {
    gsap.from(el.children, {
      opacity: 0, y: 24, duration: .8, stagger: .1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true }
    });
  });

  /* ---------- Editorial split reveal ---------- */
  gsap.utils.toArray('.editorial-split').forEach(el => {
    gsap.from(el.querySelector('.editorial-text > *'), { opacity: 0, y: 30, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
    gsap.from(el.querySelectorAll('.editorial-text > *'), { opacity: 0, y: 30, duration: .9, stagger: .08, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
    gsap.fromTo(el.querySelector('.editorial-media img'), { scale: 1.2 }, { scale: 1, duration: 1.4, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 75%', once: true } });
  });

  /* ---------- Marquee re-init safe ---------- */
  ScrollTrigger.refresh();

  /* ---------- Observe late-injected product cards ---------- */
  const observer = new MutationObserver(() => {
    gsap.utils.toArray('.reveal:not(.is-seen)').forEach(el => {
      el.classList.add('is-seen');
      gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' });
    });
  });
  observer.observe(document.body, { childList: true, subtree: true });
});
