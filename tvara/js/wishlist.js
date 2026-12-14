/**
 * TVARA - Wishlist Manager
 * LocalStorage persistence, heart toggling, and wishlist page rendering
 */

const WISHLIST_STORAGE_KEY = 'tvara_wishlist_ids';

const Wishlist = {
  items: [],

  init() {
    try {
      const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
      this.items = stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error('Failed to load wishlist from localStorage', e);
      this.items = [];
    }
    this.updateBadges();
    this.syncHeartIcons();
    this.bindEvents();
    if (typeof renderWishlistPage === 'function') {
      renderWishlistPage();
    }
  },

  save() {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(this.items));
    } catch (e) {
      console.error('Failed to save wishlist to localStorage', e);
    }
    this.updateBadges();
    this.syncHeartIcons();
  },

  toggle(productId) {
    const id = parseInt(productId, 10);
    const index = this.items.indexOf(id);
    const product = getProductById(id);
    const productName = product ? product.name : 'Item';

    if (index > -1) {
      this.items.splice(index, 1);
      this.save();
      if (typeof showToast === 'function') {
        showToast(`Removed "${productName}" from Wishlist`, 'info');
      }
    } else {
      this.items.push(id);
      this.save();
      if (typeof showToast === 'function') {
        showToast(`Saved "${productName}" to Wishlist ♡`, 'success');
      }
    }

    if (typeof renderWishlistPage === 'function') {
      renderWishlistPage();
    }
  },

  has(productId) {
    return this.items.includes(parseInt(productId, 10));
  },

  moveToCart(productId, size = 'M') {
    const success = Cart.addItem(productId, size, 1);
    if (success) {
      this.items = this.items.filter(id => id !== parseInt(productId, 10));
      this.save();
      if (typeof renderWishlistPage === 'function') {
        renderWishlistPage();
      }
    }
  },

  clear() {
    this.items = [];
    this.save();
    if (typeof renderWishlistPage === 'function') {
      renderWishlistPage();
    }
  },

  getCount() {
    return this.items.length;
  },

  updateBadges() {
    const count = this.getCount();
    document.querySelectorAll('.wishlist-count-badge').forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  },

  syncHeartIcons() {
    document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
      const id = parseInt(btn.getAttribute('data-wishlist-id'), 10);
      if (this.has(id)) {
        btn.classList.add('active');
        btn.setAttribute('aria-label', 'Remove from wishlist');
      } else {
        btn.classList.remove('active');
        btn.setAttribute('aria-label', 'Add to wishlist');
      }
    });
  },

  bindEvents() {
    document.addEventListener('click', (e) => {
      const heartBtn = e.target.closest('.wishlist-toggle-btn');
      if (heartBtn) {
        e.preventDefault();
        e.stopPropagation();
        const id = heartBtn.getAttribute('data-wishlist-id');
        if (id) {
          this.toggle(id);
        }
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  Wishlist.init();
});
