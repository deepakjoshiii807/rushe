/* ==========================================================================
   RUSHÉ — finder.js
   "Find Your Signature Scent" interactive quiz.
   ========================================================================== */

const FINDER_STEPS = [
  {
    key: 'mood', title: 'What mood are you looking for?',
    options: [
      { value: 'dark', title: 'Dark & Mysterious', sub: 'Smoky, resinous, magnetic' },
      { value: 'fresh', title: 'Fresh & Clean', sub: 'Crisp, bright, effortless' },
      { value: 'warm', title: 'Warm & Seductive', sub: 'Spiced, amber, inviting' },
      { value: 'woody', title: 'Woody & Sophisticated', sub: 'Grounded, refined, quiet' },
      { value: 'sweet', title: 'Sweet & Luxurious', sub: 'Gourmand, rich, opulent' }
    ]
  },
  {
    key: 'intensity', title: 'What intensity?',
    options: [
      { value: 'soft', title: 'Soft', sub: 'A whisper close to the skin' },
      { value: 'moderate', title: 'Moderate', sub: 'Noticed, never overwhelming' },
      { value: 'strong', title: 'Strong', sub: 'A lasting, confident trail' }
    ]
  },
  {
    key: 'occasion', title: 'Where will you wear it?',
    options: [
      { value: 'everyday', title: 'Everyday', sub: 'Your daily signature' },
      { value: 'date', title: 'Date Night', sub: 'Something magnetic' },
      { value: 'formal', title: 'Formal', sub: 'Tailored occasions' },
      { value: 'party', title: 'Party', sub: 'Bold and unforgettable' },
      { value: 'evening', title: 'Evening', sub: 'After dark, elevated' }
    ]
  }
];

let finderState = { mood: null, intensity: null, occasion: null };
let finderStep = 0;

function scoreProduct(p, state) {
  let score = 0;
  if (state.mood && p.mood.includes(state.mood)) score += 3;
  if (state.intensity && p.intensity === state.intensity) score += 2;
  if (state.occasion && p.occasionTags.includes(state.occasion)) score += 2;
  return score;
}

function bestMatch(state) {
  return [...PRODUCTS].sort((a, b) => scoreProduct(b, state) - scoreProduct(a, state))[0];
}

function renderFinderProgress() {
  const el = document.querySelector('[data-finder-progress]');
  if (!el) return;
  el.innerHTML = FINDER_STEPS.map((_, i) => `<div class="dot ${i <= finderStep ? 'is-active' : ''}"></div>`).join('');
}

function renderFinderStep() {
  const stage = document.querySelector('[data-finder-stage]');
  if (!stage) return;
  renderFinderProgress();

  if (finderStep >= FINDER_STEPS.length) { renderFinderResult(); return; }

  const step = FINDER_STEPS[finderStep];
  stage.innerHTML = `
    <span class="eyebrow">Step ${finderStep + 1} of ${FINDER_STEPS.length}</span>
    <h2 class="display-md" style="margin-top:16px">${step.title}</h2>
    <div class="finder-options">
      ${step.options.map(o => `
        <button class="finder-option ${finderState[step.key] === o.value ? 'is-selected' : ''}" data-finder-choice="${o.value}">
          <div class="title">${o.title}</div>
          <div class="sub">${o.sub}</div>
        </button>`).join('')}
    </div>
    ${finderStep > 0 ? `<button class="finder-back" data-finder-back>← Back</button>` : ''}
  `;

  stage.querySelectorAll('[data-finder-choice]').forEach(btn => {
    btn.addEventListener('click', () => {
      finderState[step.key] = btn.dataset.finderChoice;
      finderStep++;
      animateFinderTransition();
    });
  });
  stage.querySelector('[data-finder-back]')?.addEventListener('click', () => {
    finderStep = Math.max(0, finderStep - 1);
    animateFinderTransition();
  });
}

function animateFinderTransition() {
  const stage = document.querySelector('[data-finder-stage]');
  if (window.gsap) {
    gsap.to(stage, { opacity: 0, y: -16, duration: .3, ease: 'power2.in', onComplete: () => {
      renderFinderStep();
      gsap.fromTo(stage, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' });
    }});
  } else { renderFinderStep(); }
}

function renderFinderResult() {
  const stage = document.querySelector('[data-finder-stage]');
  const p = bestMatch(finderState);
  stage.innerHTML = `
    <span class="eyebrow">Your Signature Scent</span>
    <div class="finder-result" style="margin-top:24px">
      <div class="finder-result-media"><img src="${p.image}" alt="${p.brand} ${p.name}"></div>
      <div>
        <div class="pd-brand">${p.brand}</div>
        <h2 class="display-md" style="margin-bottom:16px">${p.name}</h2>
        <p class="lede" style="margin-bottom:22px">${p.description}</p>
        <div style="margin-bottom:28px">
          <div class="pd-option-label">Notes</div>
          <p class="text-muted">${[...p.topNotes, ...p.heartNotes, ...p.baseNotes].join(' · ')}</p>
        </div>
        <div style="display:flex; gap:14px; flex-wrap:wrap">
          <a href="product.html?id=${p.id}" class="btn btn-primary">Discover Fragrance</a>
          <button class="btn btn-ghost" data-finder-restart>Retake Quiz</button>
        </div>
      </div>
    </div>`;
  stage.querySelector('[data-finder-restart]').addEventListener('click', () => {
    finderState = { mood: null, intensity: null, occasion: null };
    finderStep = 0;
    animateFinderTransition();
  });
  if (window.gsap) gsap.fromTo('.finder-result-media', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power4.out' });
}

function initFinder() {
  if (!document.querySelector('[data-finder-stage]')) return;
  renderFinderStep();
}

document.addEventListener('DOMContentLoaded', initFinder);
