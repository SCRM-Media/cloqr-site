/* CLOQR marketing site — scroll direction by GSAP ScrollTrigger, glide by Lenis.
   Scrubbed timelines narrate; discrete pops celebrate. Everything transforms/opacity. */

(() => {
  const doc = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));

  /* form works in every mode */
  const joinForm = $('#joinForm');
  joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    $('#join').classList.add('joined');
  });

  if (reduced || !window.gsap) {
    doc.classList.add('reduced');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---- smooth scroll ---------------------------------------------------- */
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.6 });
    });
  });

  /* ---- nav + stitch progress -------------------------------------------- */
  const nav = $('#nav');
  const stitchFill = $('#stitchFill');
  const stitchNeedle = $('#stitchNeedle');
  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate(self) {
      nav.classList.toggle('solid', self.scroll() > 40);
      gsap.set(stitchFill, { scaleY: self.progress });
      gsap.set(stitchNeedle, { top: `${self.progress * 100}%` });
    },
  });

  /* ---- hero: entrance + parallax ---------------------------------------- */
  const heroIn = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroIn
    .from('.ht-word', { yPercent: 118, duration: 1.1, stagger: 0.09 }, 0.15)
    .from('.hero-eyebrow', { opacity: 0, y: 14, duration: 0.7 }, 0.4)
    .from('.hero-sub', { opacity: 0, y: 18, duration: 0.8 }, 0.75)
    .from('.hero-ctas', { opacity: 0, y: 18, duration: 0.8 }, 0.9)
    .from('.float-card', { opacity: 0, y: 60, scale: 0.92, duration: 1.2, stagger: 0.1 }, 0.55)
    .from('.scroll-cue', { opacity: 0, duration: 0.9 }, 1.4);

  const stitchPath = $('#stitchPath');
  const spLen = stitchPath.getTotalLength();
  gsap.set(stitchPath, { strokeDasharray: `${spLen}`, strokeDashoffset: spLen });
  heroIn.to(stitchPath, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, 1.05);
  /* restore the stitch texture once drawn */
  heroIn.set(stitchPath, { strokeDasharray: '14 10', strokeDashoffset: 0 });

  $$('.float-card').forEach((card, i) => {
    gsap.to(card, {
      y: () => (i % 2 ? -140 : -220) * (1 + i * 0.12),
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.6 },
    });
    gsap.to(card, { y: '+=14', duration: 3 + i * 0.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  });
  gsap.to('.hero-inner', {
    yPercent: -14, opacity: 0.25, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom 30%', scrub: 0.6 },
  });

  /* =======================================================================
     ACT I — THE DRESSING
     One pinned stage, one scrubbed timeline: the figure draws itself, the
     closet considers, rejects, and dresses the croquis piece by piece.
     ======================================================================= */
  const strokes = $$('.fig-stroke');
  strokes.forEach((p) => {
    try {
      const len = p.getTotalLength();
      gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    } catch (e) { /* shape without length support: leave visible */ }
  });

  /* hanging positions on the rail (offsets from the dressed position) */
  const HANG = {
    '#g-tee':   { x: -330, y: -92,  rotation: -5, scale: 0.62 },
    '#g-trews': { x: -150, y: -296, rotation: 4,  scale: 0.6 },
    '#g-puffer':{ x: 40,   y: -104, rotation: -4, scale: 0.62 },
    '#g-coat':  { x: 230,  y: -140, rotation: 5,  scale: 0.6 },
    '#g-plaid': { x: 400,  y: -94,  rotation: -6, scale: 0.62 },
  };
  Object.entries(HANG).forEach(([sel, pose]) => {
    gsap.set(sel, { ...pose, transformOrigin: '50% 20%', opacity: 1, svgOrigin: false });
  });
  gsap.set(['#g-shoe-l', '#g-shoe-r'], { y: 320, opacity: 0 });
  gsap.set('#g-bag', { x: 460, y: -80, rotation: 30, opacity: 0, transformOrigin: '70% 10%' });
  gsap.set('#hangers', { opacity: 1 });
  gsap.set(['#hangers g'], { opacity: 0, y: -18 });
  gsap.set('#rail', { opacity: 0, y: -20 });

  const dress = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: '#act-dress',
      start: 'top top',
      end: 'bottom bottom',
      pin: '#dressStage',
      scrub: 0.8,
      anticipatePin: 1,
    },
  });

  const land = { ease: 'back.out(1.4)' };

  dress
    /* the figure sketches itself, the closet arrives */
    .to(strokes, { strokeDashoffset: 0, duration: 6, stagger: 0.28, ease: 'power1.inOut' }, 0)
    .to('#rail', { opacity: 1, y: 0, duration: 1.5 }, 0.5)
    .to('#hangers g', { opacity: 1, y: 0, duration: 1, stagger: 0.16 }, 1)
    .to('.stage-head', { opacity: 0, y: -40, duration: 2 }, 5)

    /* the morning briefing */
    .fromTo('#weatherChip', { opacity: 0, scale: 0.6, y: 20 }, { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'back.out(2)' }, 6)
    .fromTo('#cap1', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.6 }, 7)

    /* tee */
    .to('#g-tee', { x: 0, y: 0, rotation: 0, scale: 1, duration: 3.4, ...land }, 8.5)
    .to('#hang-tee', { opacity: 0, duration: 0.8 }, 8.9)

    /* trousers */
    .to('#g-trews', { x: 0, y: 0, rotation: 0, scale: 1, duration: 3.4, ...land }, 11.5)
    .to('#hang-trews', { opacity: 0, duration: 0.8 }, 11.9)

    /* the puffer makes its case… and is denied */
    .to('#g-puffer', { x: 18, y: -20, scale: 0.78, rotation: 2, duration: 1.6 }, 14.6)
    .to('#g-puffer', { rotation: -3, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 16.2)
    .fromTo('#rejPufferTag', { opacity: 0, scale: 0.7, y: 14 }, { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(2)' }, 16.2)
    .to('#g-puffer', { x: -760, y: 60, rotation: -38, opacity: 0, duration: 2.2, ease: 'power2.in' }, 17.6)
    .to('#hang-puffer', { opacity: 0, duration: 0.6 }, 17.8)
    .to('#rejPufferTag', { opacity: 0, y: -14, duration: 1 }, 19.4)

    /* the camel coat */
    .to('#cap1', { opacity: 0, y: -20, duration: 1.2 }, 19.5)
    .to('#g-coat', { x: 0, y: 0, rotation: 0, scale: 1, duration: 3.6, ...land }, 20.2)
    .to('#hang-coat', { opacity: 0, duration: 0.8 }, 20.6)
    .fromTo('#cap2', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.6 }, 21.5)

    /* the plaid shirt never stood a chance */
    .to('#g-plaid', { rotation: 5, duration: 0.4, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 24)
    .fromTo('#rejPlaidTag', { opacity: 0, scale: 0.7, y: 14 }, { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: 'back.out(2)' }, 24.2)
    .to('#g-plaid', { y: 720, rotation: 24, opacity: 0, duration: 2, ease: 'power2.in' }, 25.4)
    .to('#hang-plaid', { opacity: 0, duration: 0.6 }, 25.6)
    .to('#rejPlaidTag', { opacity: 0, y: -14, duration: 1 }, 27)

    /* sneakers, then the crimson crossbody */
    .to('#g-shoe-l', { y: 0, opacity: 1, duration: 2.2, ease: 'back.out(1.7)' }, 27.5)
    .to('#g-shoe-r', { y: 0, opacity: 1, duration: 2.2, ease: 'back.out(1.7)' }, 28.1)
    .to('#g-bag', { x: 0, y: 0, rotation: 0, opacity: 1, duration: 2.8, ease: 'back.out(1.3)' }, 29.5)

    /* the verdict */
    .to('#rail', { opacity: 0, y: -20, duration: 1.4 }, 31)
    .to('#hangers', { opacity: 0, duration: 1.2 }, 31)
    .to('#cap2', { opacity: 0, y: -20, duration: 1.2 }, 31.5)
    .fromTo('#lookHalo', { scale: 0.5, opacity: 0 }, { scale: 1.06, opacity: 0.75, duration: 1.6, ease: 'power2.out' }, 32.4)
    .to('#lookHalo', { scale: 1.35, opacity: 0, duration: 2 }, 34)
    .fromTo('#lookStamp',
      { opacity: 0, scale: 1.9, rotation: -30 },
      { opacity: 1, scale: 1, rotation: -7, duration: 1.6, ease: 'back.out(1.8)' }, 32.6)
    .to('#weatherChip', { opacity: 0, y: -16, duration: 1.2 }, 34.5)
    .to({}, { duration: 1.5 }); /* held beat on the finished look */

  /* =======================================================================
     ACT II — UPLOAD & MINT
     A scattered pile becomes a catalogue: the beam scans, tags typewrite,
     Threads mint.
     ======================================================================= */
  const cards = $$('.scan-card');
  const grid = $('#scanGrid');
  const SCATTER = [
    { x: -320, y: -190, rotation: -14 }, { x: 40, y: -260, rotation: 9 },
    { x: 340, y: -170, rotation: 16 },  { x: -360, y: 180, rotation: 11 },
    { x: 60, y: 260, rotation: -8 },    { x: 350, y: 200, rotation: -15 },
  ];
  cards.forEach((c, i) => {
    const s = SCATTER[i % SCATTER.length];
    gsap.set(c, { ...s, scale: 1.06, opacity: 0 });
    gsap.set($('.scan-tag', c), { clipPath: 'inset(0 100% 0 0)' });
  });

  const mcNum = $('#mcNum');
  const mint = { v: 0 };
  const scanned = { rows: [[0, 1, 2], [3, 4, 5]] };

  const upload = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: '#act-upload',
      start: 'top top',
      end: 'bottom bottom',
      pin: '#uploadStage',
      scrub: 0.8,
      anticipatePin: 1,
    },
  });

  upload
    .to(cards, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 4, stagger: 0.35, ease: 'power3.out' }, 0)
    .fromTo('#mintCounter', { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 1.4 }, 3)

    /* the beam makes one pass */
    .fromTo('#scanBeam', { opacity: 0, y: -70 }, { opacity: 1, y: 40, duration: 2 }, 6)
    .to('#scanBeam', { y: () => grid.offsetHeight - 60, duration: 8, ease: 'none' }, 8)
    .to('#scanBeam', { opacity: 0, y: '+=90', duration: 1.6 }, 16);

  scanned.rows.forEach((row, r) => {
    const t = 8 + r * 4.6;
    row.forEach((idx, k) => {
      const card = cards[idx];
      if (!card) return;
      const at = t + k * 0.5;
      upload
        .to($('.scan-flash', card), { opacity: 1, duration: 0.3 }, at)
        .to($('.scan-flash', card), { opacity: 0, duration: 0.9 }, at + 0.35)
        .to($('.scan-tag', card), { clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'power1.inOut' }, at + 0.3)
        .fromTo($('.mint-chip', card),
          { opacity: 0, scale: 0.3, y: 8 },
          { opacity: 1, scale: 1, y: 0, duration: 0.8, ease: 'back.out(2.4)' }, at + 0.7)
        .to($('.mint-chip', card), { opacity: 0, y: -26, duration: 1.2, ease: 'power1.in' }, at + 2.4)
        .to(mint, {
          v: `+=5`, duration: 0.6, ease: 'none',
          onUpdate: () => { mcNum.textContent = Math.round(mint.v); },
        }, at + 0.8);
    });
  });

  upload
    .to(cards, { opacity: 0, scale: 0.92, y: -30, duration: 3, stagger: 0.15 }, 19)
    .to('.act-upload .stage-head', { opacity: 0, y: -40, duration: 2.5 }, 19)
    .fromTo('#uploadOutro', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 3, ease: 'power3.out' }, 21.5)
    .to({}, { duration: 2 });

  /* =======================================================================
     ACT III + IV — reveals, the wallet roll, the chat
     ======================================================================= */
  $$('.reveal').forEach((el) => {
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1.1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 82%' },
    });
  });

  const walletNum = $('#walletNum');
  const wallet = { v: 0 };
  ScrollTrigger.create({
    trigger: '.wallet',
    start: 'top 75%',
    once: true,
    onEnter: () => {
      gsap.to(wallet, {
        v: 1235, duration: 2.2, ease: 'power2.out',
        onUpdate: () => { walletNum.textContent = Math.round(wallet.v).toLocaleString(); },
      });
      gsap.from('.spend-row', { opacity: 0, x: -26, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.3 });
    },
  });

  $$('.bubble').forEach((b, i) => {
    gsap.to(b, {
      opacity: 1, y: 0, scale: 1, duration: 0.9, ease: 'back.out(1.6)',
      scrollTrigger: { trigger: '.chat', start: 'top 78%' },
      delay: i * 0.35,
    });
  });

  /* ---- finale ------------------------------------------------------------ */
  gsap.from('.fw', {
    yPercent: 60, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: '.finale-h', start: 'top 85%' },
  });
  gsap.from(['.finale-sub', '.join-form'], {
    opacity: 0, y: 24, duration: 0.9, stagger: 0.15, ease: 'power3.out',
    scrollTrigger: { trigger: '.finale-h', start: 'top 75%' },
  });

  /* marquee glides forever; scrolling hard makes the closet rush past */
  const track = $('#marqueeTrack');
  const marquee = gsap.to(track, { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });
  lenis.on('scroll', ({ velocity }) => {
    marquee.timeScale(gsap.utils.clamp(0.4, 5, 1 + Math.abs(velocity) * 0.06));
  });
})();
