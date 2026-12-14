/* TVARA motion. Everything here is skipped for visitors who prefer reduced motion. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('animate' in Element.prototype)) return;
  const root = document.documentElement;
  root.classList.add('motion');
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const page = location.pathname.split('/').pop() || 'index.html';
  const make = (cls, html = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };

  /* 1. Opening: a thread sews across, then the logo appears (home page, once per visit) */
  let seen = false;
  try { seen = sessionStorage.getItem('tvara-intro'); sessionStorage.setItem('tvara-intro', '1'); } catch (e) {}
  if (page === 'index.html' && !seen) {
    const intro = make('intro', `<img src="assets/images/tvara-logo.png" alt="">
      <svg viewBox="0 0 320 60" aria-hidden="true">
        <mask id="sewn"><path class="intro-mask" pathLength="1" d="M6 34C60-4 108 66 162 32S262 4 314 30"/></mask>
        <path class="intro-thread" mask="url(#sewn)" d="M6 34C60-4 108 66 162 32S262 4 314 30"/>
      </svg>`);
    document.body.append(intro);
    root.classList.add('intro-running');
    const done = () => { root.classList.remove('intro-running'); intro.classList.add('leave'); setTimeout(() => intro.remove(), 900); };
    const timer = setTimeout(done, 2000);
    intro.addEventListener('click', () => { clearTimeout(timer); done(); });
  }

  /* 2. Banner headline rises word by word on every slide */
  document.querySelectorAll('.hero-title-line').forEach((line, l) => {
    line.innerHTML = line.textContent.trim().split(/\s+/)
      .map((w, i) => `<span class="w"><span style="--i:${l * 2 + i}">${w.replace('&', '&amp;')}</span></span>`).join(' ');
  });

  /* 3. A stitched progress line with a needle, following the scroll */
  const thread = make('scroll-thread', `<i></i><svg viewBox="0 0 34 8" aria-hidden="true"><path d="M0 4 26 1.6c6-.6 8 .9 8 2.4s-2 3-8 2.4z"/><ellipse cx="27" cy="4" rx="3" ry="1" /></svg>`);
  document.body.append(thread);

  /* 4. Moving photo ribbon on the home page */
  let ribbon;
  const after = document.querySelector('.categories-showcase');
  if (after) {
    const img = 'assets/images/';
    const shots = ['categories/kurtis/card_kurtis', 'categories/anarkalis/anarkalis_banner', 'categories/salwars/card_salwars',
      'about/about_brand_story', 'categories/coord-sets/card_coord', 'contact/contact_boutique', 'categories/anarkalis/card_anarkalis',
      'categories/salwars/salwars_cat_banner', 'products/prod_chanderi_kurti'];
    const row = list => `<div class="ribbon-row">${[...list, ...list].map(s => `<img src="${img + s}.jpg" alt="" loading="lazy">`).join('')}</div>`;
    ribbon = make('ribbon', row(shots) + row([...shots].reverse()));
    ribbon.setAttribute('aria-hidden', 'true');
    after.after(ribbon);
  }

  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const max = root.scrollHeight - innerHeight;
    thread.style.setProperty('--p', max > 0 ? Math.min(scrollY / max, 1) : 0);
    if (ribbon) {
      const r = ribbon.getBoundingClientRect();
      const t = (innerHeight - r.top) / (innerHeight + r.height);
      ribbon.style.setProperty('--x', `${Math.max(0, Math.min(1, t)) * -520}px`);
    }
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* 5. Headings and the story photo animate in when reached */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.2 });
  document.querySelectorAll('.section-header, .editorial-split, .about-stats-ribbon').forEach(el => { el.classList.add('fx'); io.observe(el); });

  /* 6. Product photos tilt toward the mouse, with a soft sheen */
  if (fine) {
    let last;
    const reset = () => { if (last) last.style.transform = ''; last = null; };
    document.addEventListener('pointermove', e => {
      const box = e.target.closest?.('.product-card-img-wrapper');
      if (box !== last) reset();
      if (!box) return;
      last = box;
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      box.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 8}deg) rotateY(${(x - 0.5) * 10}deg)`;
      box.style.setProperty('--mx', `${x * 100}%`);
      box.style.setProperty('--my', `${y * 100}%`);
    }, { passive: true });
  }

  /* 7. Adding to the bag: the photo flies into the bag icon */
  let source;
  document.addEventListener('click', e => {
    const scope = e.target.closest('.product-card, .pdp-grid, .pdp-mobile-sticky-bar, .quick-view-modal, .wishlist-card');
    source = scope && (scope.querySelector('.product-img-primary, .qv-main-img, img') || document.querySelector('.pdp-main-img'));
    if (!source) source = document.querySelector('.pdp-main-img');
  }, true);
  if (typeof Cart !== 'undefined') {
    const add = Cart.addItem;
    Cart.addItem = function (...args) {
      const from = source?.getBoundingClientRect();
      const bag = [...document.querySelectorAll('.tabbar a[href="cart.html"], .cart-trigger-btn')].find(b => b.offsetWidth);
      if (from?.width && bag) {
        const to = bag.getBoundingClientRect(), ghost = source.cloneNode();
        ghost.className = 'fly';
        ghost.removeAttribute('id');
        Object.assign(ghost.style, { left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px' });
        document.body.append(ghost);
        const dx = to.left + to.width / 2 - (from.left + from.width / 2), dy = to.top + to.height / 2 - (from.top + from.height / 2);
        ghost.animate([
          { transform: 'none', opacity: 1, borderRadius: '40px 4px' },
          { transform: `translate(${dx * 0.45}px, ${dy * 0.45 - 90}px) scale(.45) rotate(-8deg)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${dx}px, ${dy}px) scale(.06) rotate(10deg)`, opacity: 0.3, borderRadius: '50%' }
        ], { duration: 900, easing: 'cubic-bezier(.55,.05,.35,1)' }).onfinish = () => {
          ghost.remove();
          bag.animate([{ scale: 1 }, { scale: 1.35 }, { scale: 0.92 }, { scale: 1 }], { duration: 450 });
        };
      }
      // Add at once: "Buy now" leaves the page right after this call
      return add.apply(this, args);
    };
  }
})();
