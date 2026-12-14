/* Phone layout helpers: bottom menu bar and the Filter button */
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';

  if (!/^(product|checkout)\.html$/.test(page)) {
    const icon = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const bar = document.createElement('nav');
    bar.className = 'tabbar';
    bar.setAttribute('aria-label', 'Quick menu');
    bar.innerHTML = `
      <a href="index.html">${icon('<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>')}Home</a>
      <button type="button" data-shop>${icon('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>')}Shop</button>
      <a href="wishlist.html">${icon('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>')}Wishlist<span class="nav-icon-badge wishlist-count-badge" style="display:none">0</span></a>
      <a href="cart.html">${icon('<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>')}Bag<span class="nav-icon-badge cart-count-badge" style="display:none">0</span></a>`;
    bar.querySelector(`a[href="${page}"]`)?.setAttribute('aria-current', 'page');
    bar.querySelector('[data-shop]').addEventListener('click', () => document.getElementById('mobile-menu-btn')?.click());
    document.body.append(bar);
    document.body.classList.add('has-tabbar');
  }

  const filters = document.querySelector('.filter-sidebar');
  const toolbar = document.querySelector('.category-toolbar');
  if (filters && toolbar) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-toggle';
    btn.textContent = 'Filter';
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const open = filters.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? 'Close filters' : 'Filter';
    });
    toolbar.append(btn);
  }
})();
