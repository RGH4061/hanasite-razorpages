/* careers.js — life-at-Hana tabs + carousels, job filters, topo canvas (vanilla, extracted) */

'use strict';

// ── Life-at-Hana image carousels (re-runs on each render) ──
function initCarousels(root) {
  root.querySelectorAll('.life-img-scroll').forEach(scroll => {
    if (scroll.dataset.carouselReady) return;
    scroll.dataset.carouselReady = '1';

    const wrap = document.createElement('div');
    wrap.className = 'life-img-scroll-wrap';
    scroll.parentNode.insertBefore(wrap, scroll);
    wrap.appendChild(scroll);

    const left  = document.createElement('button');
    const right = document.createElement('button');
    left.className  = 'scroll-arrow scroll-arrow-left hidden';
    right.className = 'scroll-arrow scroll-arrow-right';
    left.setAttribute('aria-label',  (window.CAREERS_L10N && window.CAREERS_L10N.prevImage) || 'Previous image');
    right.setAttribute('aria-label', (window.CAREERS_L10N && window.CAREERS_L10N.nextImage) || 'Next image');
    left.textContent  = '‹';
    right.textContent = '›';
    wrap.appendChild(left);
    wrap.appendChild(right);

    const slideWidth = () => scroll.clientWidth * 0.92;
    const update = () => {
      left.classList.toggle('hidden',  scroll.scrollLeft < 4);
      right.classList.toggle('hidden', scroll.scrollLeft >= scroll.scrollWidth - scroll.clientWidth - 4);
    };
    left.addEventListener('click',  () => { scroll.scrollBy({ left: -slideWidth(), behavior: 'smooth' }); });
    right.addEventListener('click', () => { scroll.scrollBy({ left:  slideWidth(), behavior: 'smooth' }); });
    scroll.addEventListener('scroll', update);
    update();
  });
}

// ── Life at Hana — per-location content ─────────────
//  Six core sections per site. Edit the text here to change what each
//  plant shows; the same six titles run across every location. If you
//  rename a title, add it to CARD_KEY below so its photos and Thai card resolve.
const LIFE_DATA = {
  ayutthaya: [
    { title: "Annual company days",         desc: "The Ayutthaya site comes together each year to celebrate its work in IC assembly and test." },
    { title: "Celebrations",                desc: "Songkran, New Year, and team milestones marked across the Ayutthaya campus." },
    { title: "Community outreach",          desc: "Supporting schools and families throughout Ayutthaya province." },
    { title: "Technical training program",  desc: "Hands-on training in semiconductor packaging, assembly, and test." },
    { title: "Health and wellbeing",        desc: "On-site clinic, sports facilities, and wellbeing programs across every shift." },
    { title: "Student scholarship and internship programs", desc: "Sponsoring local students into careers in semiconductor manufacturing." }
  ],
  bangkok: [
    { title: "Annual company days",         desc: "Group-wide company days bringing our head-office teams together." },
    { title: "Celebrations",                desc: "Festivals, awards, and milestones marked at our Bangkok headquarters." },
    { title: "Community outreach",          desc: "Group CSR programs coordinated from Bangkok across all Hana sites." },
    { title: "Technical training program",  desc: "Leadership, commercial, and customer-management development." },
    { title: "Health and wellbeing",        desc: "Modern offices, flexible working, and wellbeing support." },
    { title: "Student scholarship",         desc: "Running Hana's group scholarship and graduate-intake programs." }
  ],
  lamphun: [
    { title: "Annual company days",         desc: "Celebrating the Lamphun site's PCBA and box-build achievements each year." },
    { title: "Celebrations",                desc: "Northern Thai festivals and team milestones across the Lamphun site." },
    { title: "Community outreach",          desc: "Many of the Lamphun team are from Lamphun itself." },
    { title: "Technical training program",  desc: "SMT, PCBA, and box-build skills training at every level." },
    { title: "Health and wellbeing",        desc: "Canteen, transport support, and health programs for all employees." },
    { title: "Student scholarship",         desc: "Investing in young manufacturing talent across the Lamphun region." }
  ],
  kohkong: [
    { title: "Annual company days",         desc: "Annual parties and team-building days that bring the Koh Kong team together." },
    { title: "Celebrations",                desc: "Khmer New Year and team achievements celebrated at Koh Kong." },
    { title: "Community outreach",          desc: "Creating local jobs and supporting families across Koh Kong province." },
    { title: "Technical training program",  desc: "Building assembly and manufacturing skills from the ground up." },
    { title: "Health and wellbeing",        desc: "A safe, supportive workplace with on-site welfare facilities." },
    { title: "Student scholarship",         desc: "Opening pathways into electronics manufacturing for Cambodian students." }
  ],
  jiaxing: [
    { title: "Annual company days",         desc: "The whole Jiaxing team together to mark the year's achievements." },
    { title: "Celebrations",                desc: "Lunar New Year, Mid-Autumn Festival, and team milestones at Jiaxing." },
    { title: "Community outreach",          desc: "Supporting the families and neighborhoods around our Jiaxing site." },
    { title: "Technical training program",  desc: "Die attach, wire bond, and test skills training at every level." },
    { title: "Health and wellbeing",        desc: "Canteen, transport support, and health programs for all employees." },
    { title: "Student scholarship",         desc: "Working with local technical schools to bring new engineers into the industry." }
  ]
};

const lifeGrid = document.getElementById('life-grid');
const lifeSvg = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><rect x="3" y="3" width="18" height="14" rx="1.5"/><circle cx="8" cy="9" r="2"/><path d="M3 17l4-4 3 3 4-5 7 6"/></svg>';

// ── Optional localisation / asset-base hooks ──
// A page in a subdirectory (e.g. /th/careers) sets window.CAREERS_ASSET_BASE before
// this file loads so the life photos resolve; window.CAREERS_L10N swaps the card
// titles, descriptions and UI strings. Alt text stays on the English title.
const ASSET_BASE = window.CAREERS_ASSET_BASE || '';
const L10N = window.CAREERS_L10N || null;

function slugify(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }

// Photo files and the /th/careers card map are keyed by each card's original title.
// A card whose English title has since changed maps back to that title here.
const CARD_KEY = { "Technical training program": "Technical training programme", "Student scholarship and internship programs": "Student scholarship" };

// Life-at-Hana photos that exist as files under images/life/. Slides without
// a photo fall back to the placeholder icon.
const LIFE_PHOTOS = new Set([
  "life-ayutthaya-annual-company-days-1","life-ayutthaya-annual-company-days-2",
  "life-ayutthaya-celebrations-1","life-ayutthaya-celebrations-2","life-ayutthaya-celebrations-3",
  "life-ayutthaya-community-outreach-1",
  "life-ayutthaya-technical-training-programme-1","life-ayutthaya-technical-training-programme-2",
  "life-ayutthaya-health-and-wellbeing-1","life-ayutthaya-health-and-wellbeing-2",
  "life-ayutthaya-student-scholarship-1","life-ayutthaya-student-scholarship-2","life-ayutthaya-student-scholarship-3",
  "life-bangkok-annual-company-days-1",
  "life-bangkok-celebrations-1","life-bangkok-celebrations-2",
  "life-bangkok-community-outreach-1","life-bangkok-community-outreach-2","life-bangkok-community-outreach-3",
  "life-bangkok-technical-training-programme-1",
  "life-bangkok-health-and-wellbeing-1","life-bangkok-health-and-wellbeing-2",
  "life-bangkok-student-scholarship-1","life-bangkok-student-scholarship-2",
  "life-lamphun-annual-company-days-1","life-lamphun-annual-company-days-2",
  "life-lamphun-celebrations-1","life-lamphun-celebrations-2","life-lamphun-celebrations-3",
  "life-lamphun-community-outreach-1","life-lamphun-community-outreach-2",
  "life-lamphun-technical-training-programme-1","life-lamphun-technical-training-programme-2",
  "life-lamphun-health-and-wellbeing-1","life-lamphun-health-and-wellbeing-2","life-lamphun-health-and-wellbeing-3",
  "life-lamphun-student-scholarship-1","life-lamphun-student-scholarship-2","life-lamphun-student-scholarship-3",
  "life-kohkong-annual-company-days-1","life-kohkong-annual-company-days-2","life-kohkong-celebrations-1","life-kohkong-celebrations-2",
  "life-kohkong-community-outreach-1","life-kohkong-community-outreach-2","life-kohkong-community-outreach-3","life-kohkong-technical-training-programme-1","life-kohkong-technical-training-programme-2",
  "life-kohkong-health-and-wellbeing-1","life-kohkong-student-scholarship-1",
  "life-jiaxing-annual-company-days-1","life-jiaxing-annual-company-days-2",
  "life-jiaxing-annual-company-days-3","life-jiaxing-annual-company-days-4",
  "life-jiaxing-celebrations-1","life-jiaxing-celebrations-2","life-jiaxing-celebrations-3",
  "life-jiaxing-celebrations-4","life-jiaxing-celebrations-5",
  "life-jiaxing-community-outreach-1","life-jiaxing-community-outreach-2","life-jiaxing-community-outreach-3",
  "life-jiaxing-technical-training-programme-1","life-jiaxing-technical-training-programme-2",
  "life-jiaxing-health-and-wellbeing-1","life-jiaxing-health-and-wellbeing-2","life-jiaxing-health-and-wellbeing-3",
  "life-jiaxing-student-scholarship-1"
]);

function lifeCard(card, loc) {
  const key = CARD_KEY[card.title] || card.title;
  const base = 'life-' + loc + '-' + slugify(key) + '-';
  let slides = '';
  for (let n = 1; n <= 6; n++) {
    const id = base + n;
    if (!LIFE_PHOTOS.has(id)) continue;
    const ext = '.webp';
    slides += '<div class="life-img-slide"><img class="life-photo" loading="lazy" ' +
              'src="' + ASSET_BASE + 'images/life/' + id + ext + '" alt="' + card.title + ' at Hana ' + loc + '" /></div>';
  }
  if (!slides) {
    slides = '<div class="life-img-slide">' + lifeSvg + '<span>' + ((L10N && L10N.photoSoon) || 'Photo coming soon') + '</span></div>';
  }
  const tr = L10N && L10N.cards ? L10N.cards[key] : null;
  const trDesc = L10N && L10N.descs && L10N.descs[loc] ? L10N.descs[loc][key] : null;
  return '<div class="life-img">' +
           '<div class="life-img-scroll">' + slides + '</div>' +
           '<div class="life-img-cap">' +
             '<div class="cap-title">' + (tr ? tr.title : card.title) + '</div>' +
             '<p class="cap-desc">' + (trDesc || (tr ? tr.desc : card.desc)) + '</p>' +
           '</div>' +
         '</div>';
}

function renderLife(loc) {
  lifeGrid.innerHTML = LIFE_DATA[loc].map(card => lifeCard(card, loc)).join('');
  initCarousels(lifeGrid);
}

document.querySelectorAll('.life-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.life-tab').forEach(t => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    renderLife(tab.dataset.loc);
  });
});

renderLife('ayutthaya');

// ── Filter logic ────────────────────────────────────
const checkboxes = document.querySelectorAll('.filter-sidebar input[type="checkbox"]');
const cards = document.querySelectorAll('.job-card');
const countEl = document.getElementById('job-count');

const locMap  = { 'f-bkk': 'bangkok', 'f-ayt': 'ayutthaya', 'f-lpn': 'lamphun', 'f-kk': 'kohkong', 'f-jx': 'jiaxing' };
const typeMap = { 'f-ft': 'fulltime', 'f-ct': 'contract', 'f-int': 'internship' };
// Department boxes are generated from the roles (data-dept); pages without them skip this filter.
const deptBoxes = document.querySelectorAll('.filter-sidebar input[data-dept]');

// A filter group whose boxes are not on the page (no roles of that kind, or Position type with
// one type only) does not filter. Pages without the department boxes skip that filter.
function activeFrom(map) {
  const present = Object.entries(map).filter(([id]) => document.getElementById(id));
  if (present.length === 0) return null;
  return present.filter(([id]) => document.getElementById(id).checked).map(([,v]) => v);
}
const noMatch = document.getElementById('jobs-nomatch');
const filterState = document.getElementById('filter-state');

function applyFilters() {
  const activeLocs  = activeFrom(locMap);
  const activeTypes = activeFrom(typeMap);
  const activeDepts = deptBoxes.length ? Array.from(deptBoxes).filter(cb => cb.checked).map(cb => cb.dataset.dept) : null;
  let visible = 0;
  cards.forEach(card => {
    const show = (!activeLocs  || activeLocs.includes(card.dataset.location))
              && (!activeTypes || activeTypes.includes(card.dataset.type))
              && (!activeDepts || activeDepts.includes(card.dataset.dept));
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });
  if (countEl) countEl.textContent = L10N && L10N.roles ? visible + L10N.roles : visible + (visible === 1 ? ' role' : ' roles');
  if (noMatch) noMatch.hidden = visible > 0;
  // Location headings (English page): hide a plant's heading when none of its roles is showing.
  document.querySelectorAll('.job-group').forEach(g => {
    const n = Array.from(g.querySelectorAll('.job-card')).filter(c => c.style.display !== 'none').length;
    g.hidden = n === 0;
    const countTag = g.querySelector('.job-group-count');
    if (countTag) countTag.textContent = n + (n === 1 ? ' role' : ' roles');
  });
  if (filterState) filterState.textContent = visible < cards.length ? visible + ' of ' + cards.length : '';
}
function clearFilters() {
  checkboxes.forEach(cb => cb.checked = true);
  applyFilters();
}
// Phones and tablets: the "Filter roles" button opens and closes the filter groups.
const filterToggle = document.querySelector('.filter-toggle');
if (filterToggle) filterToggle.addEventListener('click', () => {
  const open = filterToggle.getAttribute('aria-expanded') !== 'true';
  filterToggle.setAttribute('aria-expanded', open);
  filterToggle.closest('.filter-sidebar').classList.toggle('open', open);
});
checkboxes.forEach(cb => cb.addEventListener('change', applyFilters));

// ═══════════════════════════════════════════════════
//  TOPOGRAPHIC CONTOURS — light variant (Life + Stories band)
// ═══════════════════════════════════════════════════
(function () {
  const band = document.querySelector('.life-double-band');
  const cvs  = document.getElementById('life-topo');
  const ctx  = cvs.getContext('2d');
  let W, H;

  function resize() {
    W = cvs.width  = band.offsetWidth;
    H = cvs.height = band.offsetHeight;
  }

  function draw() {
    const grd = ctx.createLinearGradient(0, 0, W * 0.85, H);
    grd.addColorStop(0,    '#ffffff');
    grd.addColorStop(0.65, '#e8f0f8');
    grd.addColorStop(1,    '#f4f7fc');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, W, H);

    ctx.lineCap  = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 0.9;
    for (let i = 0; i < 28; i++) {
      const offset = i * 18;
      const yBase  = 80 + i * 14;
      const op     = 0.08 + (i % 4) * 0.06;
      ctx.globalAlpha = op;
      ctx.strokeStyle = '#0E4A7C';
      ctx.beginPath();
      for (let x = -50; x <= W + 50; x += 25) {
        const y = yBase
          + Math.sin((x + offset) * 0.008) * 24
          + Math.sin((x + offset) * 0.018) * 14;
        if (x === -50) ctx.moveTo(x, y);
        else           ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.globalAlpha = 1;
    const veil = ctx.createLinearGradient(0, 0, Math.min(W * 0.42, 500), 0);
    veil.addColorStop(0,   'rgba(255,255,255,0.78)');
    veil.addColorStop(1,   'rgba(255,255,255,0)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, W, H);
  }

  resize();
  draw();
  window.addEventListener('resize', () => { resize(); draw(); });
})();
// ── Hear from our team: sideways story carousel with slow auto-advance ──
// Arrows move one card; autoplay moves one card every data-autoplay ms and
// loops to the start. Autoplay pauses on hover, keyboard focus, touch, while
// the story lightbox is open, when the band is off-screen or the tab hidden,
// and is off entirely for prefers-reduced-motion.
document.querySelectorAll('.stories-carousel').forEach(car => {
  const track = car.querySelector('.stories-track');
  const prev = car.querySelector('.stories-prev');
  const next = car.querySelector('.stories-next');
  if (!track) return;
  const step = () => {
    const c = track.querySelector('.story-card');
    return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 16) : track.clientWidth;
  };
  const atEnd = () => track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
  const update = () => {
    if (prev) prev.classList.toggle('hidden', track.scrollLeft < 4);
    if (next) next.classList.toggle('hidden', atEnd());
  };
  const go = dir => track.scrollBy({ left: dir * step(), behavior: 'smooth' });
  let timer = null, hold = false, visible = false;
  const delay = parseInt(car.dataset.autoplay, 10) || 7000;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lightboxOpen = () => { const lb = document.getElementById('story-lightbox'); return lb && lb.classList.contains('open'); };
  const tick = () => {
    if (hold || !visible || document.hidden || lightboxOpen()) return;
    if (atEnd()) track.scrollTo({ left: 0, behavior: 'smooth' }); else go(1);
  };
  const start = () => { if (!reduce && !timer) timer = setInterval(tick, delay); };
  const restart = () => { clearInterval(timer); timer = null; start(); };
  if (prev) prev.addEventListener('click', () => { go(-1); restart(); });
  if (next) next.addEventListener('click', () => { go(1); restart(); });
  track.addEventListener('scroll', update, { passive: true });
  car.addEventListener('mouseenter', () => { hold = true; });
  car.addEventListener('mouseleave', () => { hold = false; restart(); });
  car.addEventListener('focusin', () => { hold = true; });
  car.addEventListener('focusout', () => { hold = false; });
  track.addEventListener('touchstart', () => { hold = true; }, { passive: true });
  track.addEventListener('touchend', () => { hold = false; restart(); }, { passive: true });
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); go(-1); }
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { threshold: 0.4 }).observe(car);
  } else visible = true;
  window.addEventListener('resize', update);
  update(); start();
});
