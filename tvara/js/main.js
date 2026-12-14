/**
 * TVARA - Master UI Controller & Interaction Logic
 * Pure Vanilla JavaScript: Glassmorphism Navbar, Search Overlay, Quick View Modal,
 * Toast Notifications, Mobile Menu, PDP, Filters & Sorting
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initMobileMenu();
  initSearchOverlay();
  initQuickViewModal();
  initScrollReveal();
  initCurrentPageLogic();
  initHeroSlider();
  initPageTransitions();
  initScrollExplore();
  initClipReveal();
});

/* ========================================================
   1. NAVBAR SCROLL EFFECT
   ======================================================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar-floating');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 30) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

/* ========================================================
   2. MOBILE FULL-SCREEN MENU
   ======================================================== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const menuCloseBtn = document.getElementById('mobile-menu-close');
  const menuOverlay = document.getElementById('mobile-menu-overlay');

  if (!menuBtn || !menuOverlay) return;

  const openMenu = () => {
    menuOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    menuOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  menuBtn.addEventListener('click', openMenu);
  if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);

  // Close when clicking any navigation link inside mobile menu
  menuOverlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
}

/* ========================================================
   3. SEARCH OVERLAY & LIVE AUTOCOMPLETE
   ======================================================== */
function initSearchOverlay() {
  const searchTriggers = document.querySelectorAll('.search-trigger-btn');
  const searchOverlay = document.getElementById('search-overlay');
  const searchClose = document.getElementById('search-close-btn');
  const searchInput = document.getElementById('search-input');
  const searchResultsContainer = document.getElementById('search-results');
  const searchEmpty = document.getElementById('search-empty-state');
  const searchInitial = document.getElementById('search-initial-suggestions');

  if (!searchOverlay || !searchInput) return;

  const openSearch = (e) => {
    if (e) e.preventDefault();
    searchOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => searchInput.focus(), 250);
  };

  const closeSearch = () => {
    searchOverlay.classList.remove('open');
    document.body.style.overflow = '';
    searchInput.value = '';
    if (searchResultsContainer) searchResultsContainer.innerHTML = '';
    if (searchInitial) searchInitial.style.display = 'block';
    if (searchEmpty) searchEmpty.style.display = 'none';
  };

  searchTriggers.forEach(btn => btn.addEventListener('click', openSearch));
  if (searchClose) searchClose.addEventListener('click', closeSearch);

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('open')) {
      closeSearch();
    }
  });

  // Search input live querying
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (!val) {
      if (searchResultsContainer) searchResultsContainer.innerHTML = '';
      if (searchInitial) searchInitial.style.display = 'block';
      if (searchEmpty) searchEmpty.style.display = 'none';
      return;
    }

    if (searchInitial) searchInitial.style.display = 'none';

    const results = searchProducts(val);
    if (results.length === 0) {
      if (searchResultsContainer) searchResultsContainer.innerHTML = '';
      if (searchEmpty) {
        searchEmpty.style.display = 'block';
        searchEmpty.querySelector('.search-query-text').textContent = val;
      }
    } else {
      if (searchEmpty) searchEmpty.style.display = 'none';
      if (searchResultsContainer) {
        searchResultsContainer.innerHTML = results.map(p => `
          <a href="product.html?id=${p.id}" class="search-result-item" onclick="document.getElementById('search-overlay').classList.remove('open'); document.body.style.overflow = '';">
            <img src="${p.image}" alt="${p.name}" class="search-result-img" />
            <div class="search-result-info">
              <span class="search-result-cat">${p.categoryName}</span>
              <h4 class="search-result-title">${p.name}</h4>
              <div class="search-result-prices">
                <span class="search-result-price">₹${p.price.toLocaleString('en-IN')}</span>
                ${p.oldPrice ? `<span class="search-result-old-price">₹${p.oldPrice.toLocaleString('en-IN')}</span>` : ''}
              </div>
            </div>
            <span class="search-result-arrow">&rarr;</span>
          </a>
        `).join('');
      }
    }
  });

  // Quick tag chips
  searchOverlay.querySelectorAll('.search-tag-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      searchInput.value = chip.getAttribute('data-tag');
      searchInput.dispatchEvent(new Event('input'));
    });
  });
}

/* ========================================================
   4. QUICK VIEW MODAL
   ======================================================== */
let activeQuickViewProduct = null;
let activeQuickViewSize = 'M';

function initQuickViewModal() {
  const modal = document.getElementById('quick-view-modal');
  const overlay = document.getElementById('quick-view-overlay');
  const closeBtn = document.getElementById('quick-view-close');

  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
    activeQuickViewProduct = null;
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (overlay) overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });

  // Delegate quick-view button clicks anywhere on page
  document.addEventListener('click', (e) => {
    const qvBtn = e.target.closest('.quick-view-trigger');
    if (qvBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = qvBtn.getAttribute('data-product-id');
      openQuickView(id);
    }
  });
}

function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  activeQuickViewProduct = product;
  activeQuickViewSize = product.sizes[0] || 'M';

  const modal = document.getElementById('quick-view-modal');
  const overlay = document.getElementById('quick-view-overlay');
  const content = document.getElementById('quick-view-content');

  if (!modal || !content) return;

  content.innerHTML = `
    <div class="qv-grid">
      <div class="qv-image-col">
        <img src="${product.image}" alt="${product.name}" class="qv-main-img" id="qv-active-img" />
        <div class="qv-thumbnails">
          ${product.gallery.map((img, idx) => `
            <img src="${img}" alt="${product.name} angle ${idx + 1}" class="qv-thumb ${idx === 0 ? 'active' : ''}" onclick="document.getElementById('qv-active-img').src='${img}'; document.querySelectorAll('.qv-thumb').forEach(t => t.classList.remove('active')); this.classList.add('active');" />
          `).join('')}
        </div>
      </div>
      <div class="qv-details-col">
        <div class="qv-category-badge">${product.categoryName}</div>
        <h3 class="qv-title">${product.name}</h3>
        <div class="qv-ratings">
          <span class="qv-stars">★★★★★</span>
          <span class="qv-rating-text">${product.rating} (${product.reviewsCount} reviews)</span>
        </div>
        <div class="qv-price-row">
          <span class="qv-price">₹${product.price.toLocaleString('en-IN')}</span>
          ${product.oldPrice ? `<span class="qv-old-price">₹${product.oldPrice.toLocaleString('en-IN')}</span>` : ''}
          ${product.discount ? `<span class="qv-discount">${product.discount}</span>` : ''}
        </div>
        <p class="qv-desc">${product.description}</p>
        <div class="qv-size-section">
          <div class="qv-size-header">
            <span>Select Size</span>
            <a href="product.html?id=${product.id}#size-guide" class="qv-size-guide-link">Size Guide</a>
          </div>
          <div class="qv-size-selector">
            ${product.sizes.map(size => `
              <button class="qv-size-btn ${size === activeQuickViewSize ? 'active' : ''}" onclick="activeQuickViewSize='${size}'; document.querySelectorAll('.qv-size-btn').forEach(b => b.classList.remove('active')); this.classList.add('active');">
                ${size}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="qv-actions">
          <button class="btn btn-primary qv-add-btn" onclick="Cart.addItem(${product.id}, activeQuickViewSize, 1); document.getElementById('quick-view-modal').classList.remove('open'); document.getElementById('quick-view-overlay').classList.remove('open'); document.body.style.overflow = '';">
            Add to Bag
          </button>
          <button class="btn btn-secondary qv-wishlist-btn wishlist-toggle-btn ${Wishlist.has(product.id) ? 'active' : ''}" data-wishlist-id="${product.id}" onclick="Wishlist.toggle(${product.id}); this.classList.toggle('active');">
            ♡ Save
          </button>
        </div>
        <a href="product.html?id=${product.id}" class="qv-view-full-link">View Full Product Details &rarr;</a>
      </div>
    </div>
  `;

  modal.classList.add('open');
  if (overlay) overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ========================================================
   5. TOAST NOTIFICATION SYSTEM
   ======================================================== */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `tvara-toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
    <span class="toast-message">${message}</span>
  `;

  container.appendChild(toast);

  // Trigger entrance
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  // Auto remove after 3.2s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

/* ========================================================
   6. SCROLL REVEAL (Intersection Observer)
   ======================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal-on-scroll:not(.revealed)');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: '0px 0px -25px 0px',
    threshold: 0.05
  });

  elements.forEach(el => observer.observe(el));
}

/* ========================================================
   7. RENDER REUSABLE PRODUCT CARDS
   ======================================================== */
function createProductCardHTML(p) {
  const inWishlist = typeof Wishlist !== 'undefined' && Wishlist.has(p.id);
  return `
    <article class="product-card reveal-on-scroll" data-product-id="${p.id}">
      <div class="product-card-img-wrapper">
        <a href="product.html?id=${p.id}" class="product-card-link" aria-label="${p.name}">
          <img src="${p.image}" alt="${p.name}" class="product-img-primary" loading="lazy" />
        </a>
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="product-wishlist-btn wishlist-toggle-btn ${inWishlist ? 'active' : ''}" data-wishlist-id="${p.id}" aria-label="Toggle wishlist">
          <span class="heart-icon">♥</span>
        </button>
        <div class="product-card-actions">
          <button class="btn-card-quickview quick-view-trigger" data-product-id="${p.id}">
            Quick View
          </button>
          <button class="btn-card-atc" onclick="Cart.addItem(${p.id}, '${p.sizes[0] || 'M'}', 1)">
            + Quick Add
          </button>
        </div>
      </div>
      <div class="product-card-info">
        <div class="product-category-eyebrow">${p.categoryName}</div>
        <h3 class="product-title">
          <a href="product.html?id=${p.id}">${p.name}</a>
        </h3>
        <div class="product-rating">
          <span class="stars">★★★★★</span>
          <span class="rating-num">${p.rating}</span>
        </div>
        <div class="product-prices">
          <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.oldPrice ? `<span class="price-old">₹${p.oldPrice.toLocaleString('en-IN')}</span>` : ''}
          ${p.discount ? `<span class="price-discount">${p.discount}</span>` : ''}
        </div>
        <div class="product-sizes-hint">
          Sizes: ${p.sizes.join(' · ')}
        </div>
      </div>
    </article>
  `;
}

/* ========================================================
   8. PAGE ROUTING & SPECIFIC LOGIC DISPATCHER
   ======================================================== */
function initCurrentPageLogic() {
  const path = window.location.pathname.toLowerCase();
  
  if (path.endsWith('index.html') || path.endsWith('/') || path === '') {
    setupHomePage();
  } else if (path.includes('kurtis.html')) {
    setupCategoryPage('kurtis');
  } else if (path.includes('coord.html')) {
    setupCategoryPage('coord');
  } else if (path.includes('salwars.html')) {
    setupCategoryPage('salwars');
  } else if (path.includes('anarkalis.html')) {
    setupCategoryPage('anarkalis');
  } else if (path.includes('product.html')) {
    setupProductDetailPage();
  } else if (path.includes('wishlist.html')) {
    setupWishlistPage();
  } else if (path.includes('cart.html')) {
    setupCartPage();
  } else if (path.includes('checkout.html')) {
    setupCheckoutPage();
  } else if (path.includes('contact.html')) {
    setupContactPage();
  }
}

/* --- Home Page Logic --- */
function setupHomePage() {
  const featuredContainer = document.getElementById('home-featured-grid');
  if (featuredContainer) {
    const featured = getFeaturedProducts();
    featuredContainer.innerHTML = featured.map(createProductCardHTML).join('');
    if (typeof Wishlist !== 'undefined') Wishlist.syncHeartIcons();
    initScrollReveal();
  }

  const newArrivalsContainer = document.getElementById('home-new-arrivals-grid');
  if (newArrivalsContainer) {
    const newItems = getNewArrivals();
    newArrivalsContainer.innerHTML = newItems.map(createProductCardHTML).join('');
    if (typeof Wishlist !== 'undefined') Wishlist.syncHeartIcons();
    initScrollReveal();
  }
}

/* --- Category Page Logic with Filters & Sort --- */
function setupCategoryPage(categoryKey) {
  const grid = document.getElementById('category-product-grid');
  const countEl = document.getElementById('category-product-count');
  const sortSelect = document.getElementById('sort-select');
  const filterPriceRadios = document.querySelectorAll('input[name="price-filter"]');
  const filterSizeBtns = document.querySelectorAll('.filter-size-btn');
  const clearFiltersBtn = document.getElementById('clear-filters-btn');

  if (!grid) return;

  let selectedSize = 'all';
  let selectedPriceRange = 'all';
  let selectedSort = 'newest';

  const filterAndRender = () => {
    let items = getProductsByCategory(categoryKey);

    // Filter by size
    if (selectedSize !== 'all') {
      items = items.filter(p => p.sizes.includes(selectedSize));
    }

    // Filter by price
    if (selectedPriceRange === 'under-4000') {
      items = items.filter(p => p.price < 4000);
    } else if (selectedPriceRange === '4000-7000') {
      items = items.filter(p => p.price >= 4000 && p.price <= 7000);
    } else if (selectedPriceRange === 'above-7000') {
      items = items.filter(p => p.price > 7000);
    }

    // Sort
    if (selectedSort === 'price-low') {
      items.sort((a, b) => a.price - b.price);
    } else if (selectedSort === 'price-high') {
      items.sort((a, b) => b.price - a.price);
    } else if (selectedSort === 'rating') {
      items.sort((a, b) => b.rating - a.rating);
    } else {
      // newest
      items.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    }

    if (countEl) {
      countEl.textContent = `Showing ${items.length} couture creation${items.length === 1 ? '' : 's'}`;
    }

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="empty-filter-state">
          <div class="empty-icon">✧</div>
          <h3>No matching creations found</h3>
          <p>Try resetting your size or price filters to explore the collection.</p>
          <button class="btn btn-secondary" onclick="document.getElementById('clear-filters-btn')?.click()">Reset Filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = items.map(createProductCardHTML).join('');
      if (typeof Wishlist !== 'undefined') Wishlist.syncHeartIcons();
      initScrollReveal();
    }
  };

  // Bind size filters
  filterSizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterSizeBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.getAttribute('data-size') || 'all';
      filterAndRender();
    });
  });

  // Bind price radios
  filterPriceRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      selectedPriceRange = radio.value;
      filterAndRender();
    });
  });

  // Bind sort select
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      selectedSort = sortSelect.value;
      filterAndRender();
    });
  }

  // Clear filters
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      selectedSize = 'all';
      selectedPriceRange = 'all';
      selectedSort = 'newest';

      filterSizeBtns.forEach(b => b.classList.remove('active'));
      const defaultSize = document.querySelector('.filter-size-btn[data-size="all"]');
      if (defaultSize) defaultSize.classList.add('active');

      filterPriceRadios.forEach(r => {
        if (r.value === 'all') r.checked = true;
      });

      if (sortSelect) sortSelect.value = 'newest';
      filterAndRender();
    });
  }

  // Initial render
  filterAndRender();
}

/* --- Product Detail Page Logic --- */
function setupProductDetailPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id') || '1';
  const product = getProductById(productId) || getProductById(1);

  if (!product) return;

  // Set page title
  document.title = `${product.name} | TVARA Luxury Couture`;

  // Breadcrumbs
  const breadcrumbCat = document.getElementById('pdp-breadcrumb-cat');
  const breadcrumbTitle = document.getElementById('pdp-breadcrumb-title');
  if (breadcrumbCat) {
    breadcrumbCat.textContent = product.categoryName;
    breadcrumbCat.href = `${product.category}.html`;
  }
  if (breadcrumbTitle) breadcrumbTitle.textContent = product.name;

  // Gallery
  const mainImg = document.getElementById('pdp-main-img');
  const thumbsContainer = document.getElementById('pdp-gallery-thumbs');
  if (mainImg) mainImg.src = product.image;
  if (thumbsContainer && product.gallery) {
    thumbsContainer.innerHTML = product.gallery.map((img, idx) => `
      <div class="pdp-thumb-wrapper ${idx === 0 ? 'active' : ''}" onclick="document.getElementById('pdp-main-img').src='${img}'; document.querySelectorAll('.pdp-thumb-wrapper').forEach(t => t.classList.remove('active')); this.classList.add('active');">
        <img src="${img}" alt="${product.name} perspective ${idx + 1}" />
      </div>
    `).join('');
  }

  // Title, Ratings, Price
  const titleEl = document.getElementById('pdp-title');
  const priceEl = document.getElementById('pdp-price');
  const oldPriceEl = document.getElementById('pdp-old-price');
  const discountEl = document.getElementById('pdp-discount');
  const badgeEl = document.getElementById('pdp-badge');
  const ratingEl = document.getElementById('pdp-rating');

  if (titleEl) titleEl.textContent = product.name;
  if (priceEl) priceEl.textContent = `₹${product.price.toLocaleString('en-IN')}`;
  if (oldPriceEl) {
    if (product.oldPrice) {
      oldPriceEl.textContent = `₹${product.oldPrice.toLocaleString('en-IN')}`;
      oldPriceEl.style.display = 'inline';
    } else {
      oldPriceEl.style.display = 'none';
    }
  }
  if (discountEl) {
    discountEl.textContent = product.discount || '';
    discountEl.style.display = product.discount ? 'inline-block' : 'none';
  }
  if (badgeEl) {
    badgeEl.textContent = product.badge || 'Artisanal';
  }
  if (ratingEl) {
    ratingEl.textContent = `${product.rating} ★ (${product.reviewsCount} verified reviews)`;
  }

  // Description and Specifications
  const descEl = document.getElementById('pdp-desc');
  const fabricEl = document.getElementById('pdp-fabric-spec');
  const careEl = document.getElementById('pdp-care-spec');
  const deliveryEl = document.getElementById('pdp-delivery-spec');

  if (descEl) descEl.textContent = product.description;
  if (fabricEl) fabricEl.textContent = product.fabric;
  if (careEl) careEl.textContent = product.care;
  if (deliveryEl) deliveryEl.textContent = product.delivery;

  // Sizes
  let selectedSize = product.sizes[0] || 'M';
  const sizeContainer = document.getElementById('pdp-size-selector');
  if (sizeContainer) {
    sizeContainer.innerHTML = product.sizes.map((sz, i) => `
      <button class="pdp-size-pill ${i === 0 ? 'active' : ''}" data-size="${sz}">
        ${sz}
      </button>
    `).join('');

    sizeContainer.querySelectorAll('.pdp-size-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        sizeContainer.querySelectorAll('.pdp-size-pill').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedSize = btn.getAttribute('data-size');
      });
    });
  }

  // Quantity controls
  let quantity = 1;
  const qtyNum = document.getElementById('pdp-qty-num');
  const qtyDec = document.getElementById('pdp-qty-dec');
  const qtyInc = document.getElementById('pdp-qty-inc');

  if (qtyDec && qtyInc && qtyNum) {
    qtyDec.addEventListener('click', () => {
      if (quantity > 1) {
        quantity--;
        qtyNum.textContent = quantity;
      }
    });
    qtyInc.addEventListener('click', () => {
      if (quantity < 10) {
        quantity++;
        qtyNum.textContent = quantity;
      }
    });
  }

  // Add to Bag buttons (Desktop & Mobile Sticky)
  const atcBtn = document.getElementById('pdp-atc-btn');
  const buyNowBtn = document.getElementById('pdp-buy-now-btn');
  const mobileAtcBtn = document.getElementById('pdp-mobile-atc-btn');
  const mobileBuyNowBtn = document.getElementById('pdp-mobile-buy-btn');

  const handleAddToCart = () => {
    Cart.addItem(product.id, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    Cart.addItem(product.id, selectedSize, quantity);
    window.location.href = 'checkout.html';
  };

  if (atcBtn) atcBtn.addEventListener('click', handleAddToCart);
  if (buyNowBtn) buyNowBtn.addEventListener('click', handleBuyNow);
  if (mobileAtcBtn) mobileAtcBtn.addEventListener('click', handleAddToCart);
  if (mobileBuyNowBtn) mobileBuyNowBtn.addEventListener('click', handleBuyNow);

  // Wishlist button on PDP
  const pdpWishlistBtn = document.getElementById('pdp-wishlist-btn');
  if (pdpWishlistBtn) {
    pdpWishlistBtn.setAttribute('data-wishlist-id', product.id);
    if (Wishlist.has(product.id)) pdpWishlistBtn.classList.add('active');
    pdpWishlistBtn.addEventListener('click', () => {
      Wishlist.toggle(product.id);
      pdpWishlistBtn.classList.toggle('active');
    });
  }

  // Accordions for fabric, sizing, shipping
  document.querySelectorAll('.pdp-accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const parent = trigger.closest('.pdp-accordion-item');
      if (parent) {
        parent.classList.toggle('open');
      }
    });
  });

  // Related Products
  const relatedGrid = document.getElementById('pdp-related-grid');
  if (relatedGrid) {
    const related = TVARA_PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map(createProductCardHTML).join('');
    if (typeof Wishlist !== 'undefined') Wishlist.syncHeartIcons();
    initScrollReveal();
  }
}

/* --- Wishlist Page Logic --- */
function setupWishlistPage() {
  window.renderWishlistPage = () => {
    const grid = document.getElementById('wishlist-grid');
    const emptyState = document.getElementById('wishlist-empty-state');
    const countEl = document.getElementById('wishlist-total-count');

    if (!grid) return;

    const ids = Wishlist.items;
    const wishlistProducts = ids.map(id => getProductById(id)).filter(Boolean);

    if (countEl) {
      countEl.textContent = `${wishlistProducts.length} Saved Item${wishlistProducts.length === 1 ? '' : 's'}`;
    }

    if (wishlistProducts.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
    } else {
      if (emptyState) emptyState.style.display = 'none';
      grid.innerHTML = wishlistProducts.map(p => `
        <article class="product-card wishlist-card">
          <div class="product-card-img-wrapper">
            <a href="product.html?id=${p.id}" class="product-card-link">
              <img src="${p.image}" alt="${p.name}" class="product-img-primary" />
            </a>
            <button class="wishlist-remove-btn" onclick="Wishlist.toggle(${p.id});" title="Remove from wishlist" aria-label="Remove item">
              &times;
            </button>
          </div>
          <div class="product-card-info">
            <span class="product-category-eyebrow">${p.categoryName}</span>
            <h3 class="product-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
            <div class="product-prices">
              <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
              ${p.oldPrice ? `<span class="price-old">₹${p.oldPrice.toLocaleString('en-IN')}</span>` : ''}
            </div>
            <div class="wishlist-action-row">
              <button class="btn btn-primary btn-block btn-sm" onclick="Wishlist.moveToCart(${p.id}, '${p.sizes[0] || 'M'}')">
                Move to Bag
              </button>
            </div>
          </div>
        </article>
      `).join('');
    }
  };

  window.renderWishlistPage();
}

/* --- Cart Page Logic --- */
function setupCartPage() {
  window.renderCartPage = () => {
    const tableBody = document.getElementById('cart-page-items');
    const emptyState = document.getElementById('cart-page-empty');
    const tableWrap = document.getElementById('cart-page-content');
    const subtotalEl = document.getElementById('cart-page-subtotal');
    const discountEl = document.getElementById('cart-page-discount');
    const discountRow = document.getElementById('cart-page-discount-row');
    const shippingEl = document.getElementById('cart-page-shipping');
    const totalEl = document.getElementById('cart-page-total');
    const countEl = document.getElementById('cart-page-count');

    if (!tableBody) return;

    const items = Cart.items;

    if (countEl) countEl.textContent = `(${Cart.getCount()} item${Cart.getCount() === 1 ? '' : 's'})`;

    if (items.length === 0) {
      if (emptyState) emptyState.style.display = 'block';
      if (tableWrap) tableWrap.style.display = 'none';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (tableWrap) tableWrap.style.display = 'grid';

    tableBody.innerHTML = items.map(item => `
      <tr class="cart-table-row">
        <td class="cart-col-product">
          <div class="cart-table-product-cell">
            <a href="product.html?id=${item.id}">
              <img src="${item.image}" alt="${item.name}" class="cart-table-thumb" />
            </a>
            <div class="cart-table-info">
              <span class="cart-table-cat">${item.category}</span>
              <h4 class="cart-table-title"><a href="product.html?id=${item.id}">${item.name}</a></h4>
              <span class="cart-table-size">Size: <strong>${item.size}</strong></span>
              <button class="cart-table-remove-link" onclick="Cart.removeItem(${item.id}, '${item.size}')">Remove</button>
            </div>
          </div>
        </td>
        <td class="cart-col-price">₹${item.price.toLocaleString('en-IN')}</td>
        <td class="cart-col-quantity">
          <div class="cart-item-quantity-ctrl">
            <button onclick="Cart.updateQuantity(${item.id}, '${item.size}', ${item.quantity - 1})">-</button>
            <span>${item.quantity}</span>
            <button onclick="Cart.updateQuantity(${item.id}, '${item.size}', ${item.quantity + 1})">+</button>
          </div>
        </td>
        <td class="cart-col-total">₹${(item.price * item.quantity).toLocaleString('en-IN')}</td>
      </tr>
    `).join('');

    const subtotal = Cart.getSubtotal();
    const discount = Cart.getDiscount();
    const shipping = Cart.getShipping();
    const total = Cart.getTotal();

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`;
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;

    if (discountRow && discountEl) {
      if (discount > 0) {
        discountRow.style.display = 'flex';
        discountEl.textContent = `-₹${discount.toLocaleString('en-IN')}`;
      } else {
        discountRow.style.display = 'none';
      }
    }
  };

  // Coupon form
  const couponForm = document.getElementById('cart-coupon-form');
  const couponInput = document.getElementById('cart-coupon-input');
  const couponMsg = document.getElementById('cart-coupon-msg');

  if (couponForm && couponInput) {
    couponForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = Cart.applyCoupon(couponInput.value);
      if (couponMsg) {
        couponMsg.textContent = res.message;
        couponMsg.className = res.success ? 'coupon-feedback success' : 'coupon-feedback error';
      }
      window.renderCartPage();
    });
  }

  window.renderCartPage();
}

/* --- Checkout Page Logic --- */
function setupCheckoutPage() {
  window.renderCheckoutSummary = () => {
    const listEl = document.getElementById('checkout-items-list');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const discountEl = document.getElementById('checkout-discount');
    const discountRow = document.getElementById('checkout-discount-row');
    const shippingEl = document.getElementById('checkout-shipping');
    const totalEl = document.getElementById('checkout-total');

    if (!listEl) return;

    if (Cart.items.length === 0) {
      listEl.innerHTML = `
        <div class="checkout-empty-notice">
          <p>Your shopping bag is empty.</p>
          <a href="index.html" class="btn btn-secondary btn-sm">Return to Boutique</a>
        </div>
      `;
      return;
    }

    listEl.innerHTML = Cart.items.map(item => `
      <div class="checkout-item-row">
        <div class="checkout-item-left">
          <div class="checkout-img-wrap">
            <img src="${item.image}" alt="${item.name}" />
            <span class="checkout-qty-badge">${item.quantity}</span>
          </div>
          <div>
            <div class="checkout-item-title">${item.name}</div>
            <div class="checkout-item-meta">Size: ${item.size}</div>
          </div>
        </div>
        <div class="checkout-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}</div>
      </div>
    `).join('');

    const subtotal = Cart.getSubtotal();
    const discount = Cart.getDiscount();
    const shipping = Cart.getShipping();
    const total = Cart.getTotal();

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping.toLocaleString('en-IN')}`;
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;

    if (discountRow && discountEl) {
      if (discount > 0) {
        discountRow.style.display = 'flex';
        discountEl.textContent = `-₹${discount.toLocaleString('en-IN')}`;
      } else {
        discountRow.style.display = 'none';
      }
    }
  };

  window.renderCheckoutSummary();

  // Form submission
  const checkoutForm = document.getElementById('checkout-form');
  const successModal = document.getElementById('order-success-modal');

  if (checkoutForm && successModal) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (Cart.items.length === 0) {
        showToast('Your bag is empty! Please add items before checking out.', 'error');
        return;
      }

      const name = document.getElementById('cust-name')?.value.trim();
      const phone = document.getElementById('cust-phone')?.value.trim();
      const email = document.getElementById('cust-email')?.value.trim();
      const address = document.getElementById('cust-address')?.value.trim();
      const city = document.getElementById('cust-city')?.value.trim();
      const pincode = document.getElementById('cust-pincode')?.value.trim();
      const payment = document.querySelector('input[name="payment_method"]:checked')?.value || 'UPI';

      if (!name || !phone || !email || !address || !city || !pincode) {
        showToast('Please fill in all mandatory delivery fields.', 'error');
        return;
      }

      // Generate realistic TVARA order id
      const orderId = 'TVR-' + Math.floor(100000 + Math.random() * 900000);

      // Populate success modal
      document.getElementById('success-order-id').textContent = orderId;
      document.getElementById('success-cust-name').textContent = name;
      document.getElementById('success-cust-phone').textContent = phone;
      document.getElementById('success-order-total').textContent = `₹${Cart.getTotal().toLocaleString('en-IN')}`;
      document.getElementById('success-payment-method').textContent = payment;

      // Setup WhatsApp confirmation button
      const waBtn = document.getElementById('success-whatsapp-btn');
      if (waBtn) {
        const orderText = encodeURIComponent(`Hello TVARA Boutique, I just placed Order #${orderId} for ₹${Cart.getTotal().toLocaleString('en-IN')}. Please confirm my order dispatch.`);
        waBtn.href = `https://wa.me/919025361011?text=${orderText}`;
      }

      // Clear cart
      Cart.clear();

      // Show modal
      successModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
}

/* --- Contact Page Form Handler --- */
function setupContactPage() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name')?.value || 'Patron';
      showToast(`Thank you, ${name}. Our concierge atelier has received your message and will respond promptly.`, 'success');
      contactForm.reset();
    });
  }
}

/* ========================================================
   8. LUXURY CINEMATIC HERO SLIDER CONTROLLER
   ======================================================== */
function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.hero-slide');
  const counter = document.getElementById('slider-counter');
  const progressBar = document.getElementById('slider-progress-bar');
  const prevBtn = document.getElementById('slider-prev-btn');
  const nextBtn = document.getElementById('slider-next-btn');

  if (slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  const duration = 6500; // 6.5s per slide
  let startTime = null;
  let animationFrameId = null;
  let isPaused = false;
  let progress = 0;

  const updateCounter = (index) => {
    if (counter) {
      counter.textContent = `${index + 1 < 10 ? '0' : ''}${index + 1} / ${totalSlides < 10 ? '0' : ''}${totalSlides}`;
    }
  };

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      if (i === index) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    currentIndex = index;
    updateCounter(currentIndex);
    resetProgress();
  };

  const nextSlide = () => {
    const nextIdx = (currentIndex + 1) % totalSlides;
    showSlide(nextIdx);
  };

  const prevSlide = () => {
    const prevIdx = (currentIndex - 1 + totalSlides) % totalSlides;
    showSlide(prevIdx);
  };

  const animateProgress = (timestamp) => {
    if (!startTime) startTime = timestamp;

    if (!isPaused) {
      const elapsed = timestamp - startTime;
      progress = Math.min((elapsed / duration) * 100, 100);

      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }

      if (elapsed >= duration) {
        nextSlide();
        return;
      }
    } else {
      // Shift startTime forward so elapsed doesn't jump when unpaused
      startTime = timestamp - (progress / 100) * duration;
    }

    animationFrameId = requestAnimationFrame(animateProgress);
  };

  const resetProgress = () => {
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    startTime = null;
    progress = 0;
    if (progressBar) progressBar.style.width = '0%';
    animationFrameId = requestAnimationFrame(animateProgress);
  };

  // Button Listeners
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      nextSlide();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
    });
  }

  // Hover Pause on Desktop
  slider.addEventListener('mouseenter', () => {
    isPaused = true;
  });

  slider.addEventListener('mouseleave', () => {
    isPaused = false;
  });

  // Touch Swipe Support
  let touchStartX = 0;
  let touchEndX = 0;

  slider.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  slider.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  }, { passive: true });

  // Initialize first slide and kick off loop
  updateCounter(0);
  resetProgress();
}

/* ========================================================
   9. DESKTOP CUSTOM CURSOR CONTROLLER (REMOVED)
   ======================================================== */
function initDesktopCustomCursor() {
  // Custom cursor removed per design requirements
}

/* ========================================================
   10. LUXURY PAGE TRANSITION CONTROLLER
   ======================================================== */
function initPageTransitions() {
  const curtain = document.getElementById('page-transition-curtain');
  if (!curtain) return;

  // Fade in page on load: if curtain starts active, remove after short delay
  window.addEventListener('pageshow', () => {
    curtain.classList.remove('active');
  });

  // Intercept internal link clicks for smooth bottle-green transition
  document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Ignore anchors, external links, javascript:, or new tab links
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:') ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        link.target === '_blank' ||
        e.metaKey ||
        e.ctrlKey
      ) {
        return;
      }

      e.preventDefault();
      curtain.classList.add('active');

      setTimeout(() => {
        window.location.href = href;
      }, 350);
    });
  });
}

/* ========================================================
   11. SCROLL EXPLORE BUTTON
   ======================================================== */
function initScrollExplore() {
  const scrollBtn = document.getElementById('hero-scroll-btn');
  if (!scrollBtn) return;

  scrollBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById('marquee-section') || document.getElementById('explore-categories');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ========================================================
   12. LUXURY IMAGE CLIP REVEAL OBSERVER
   ======================================================== */
function initClipReveal() {
  const clipElements = document.querySelectorAll('.clip-reveal-wrap, .clip-reveal-img');
  if (clipElements.length === 0) return;

  if ('IntersectionObserver' in window) {
    const clipObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.15
    });

    clipElements.forEach(el => clipObserver.observe(el));
  } else {
    clipElements.forEach(el => el.classList.add('in-view'));
  }
}

