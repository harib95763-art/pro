/**
 * TVARA - Shopping Cart Management
 * LocalStorage persistence, drawer rendering, checkout integration
 */

const CART_STORAGE_KEY = 'tvara_cart_items';
const COUPON_STORAGE_KEY = 'tvara_applied_coupon';
const FREE_SHIPPING_THRESHOLD = 2999;

const Cart = {
  items: [],
  appliedCoupon: null,

  init() {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      this.items = stored ? JSON.parse(stored) : [];
      const storedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
      this.appliedCoupon = storedCoupon ? JSON.parse(storedCoupon) : null;
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
      this.items = [];
      this.appliedCoupon = null;
    }
    this.updateBadges();
    this.renderDrawer();
    this.bindEvents();
  },

  save() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.items));
      if (this.appliedCoupon) {
        localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(this.appliedCoupon));
      } else {
        localStorage.removeItem(COUPON_STORAGE_KEY);
      }
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
    this.updateBadges();
  },

  addItem(productId, size = 'M', quantity = 1) {
    const product = getProductById(productId);
    if (!product) return false;

    const existingIndex = this.items.findIndex(
      item => item.id === product.id && item.size === size
    );

    if (existingIndex > -1) {
      this.items[existingIndex].quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        image: product.image,
        category: product.categoryName,
        size: size,
        quantity: quantity
      });
    }

    this.save();
    this.renderDrawer();
    if (typeof showToast === 'function') {
      showToast(`Added "${product.name}" (${size}) to your bag`, 'success');
    }
    this.openDrawer();
    return true;
  },

  removeItem(productId, size) {
    this.items = this.items.filter(
      item => !(item.id === productId && item.size === size)
    );
    this.save();
    this.renderDrawer();
    if (typeof renderCartPage === 'function') renderCartPage();
    if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
    if (typeof showToast === 'function') {
      showToast('Item removed from bag', 'info');
    }
  },

  updateQuantity(productId, size, newQty) {
    const item = this.items.find(
      i => i.id === productId && i.size === size
    );
    if (!item) return;

    if (newQty <= 0) {
      this.removeItem(productId, size);
      return;
    }

    item.quantity = newQty;
    this.save();
    this.renderDrawer();
    if (typeof renderCartPage === 'function') renderCartPage();
    if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
  },

  clear() {
    this.items = [];
    this.appliedCoupon = null;
    this.save();
    this.renderDrawer();
  },

  getSubtotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getDiscount() {
    if (!this.appliedCoupon) return 0;
    const subtotal = this.getSubtotal();
    return Math.round(subtotal * (this.appliedCoupon.discountPercent / 100));
  },

  getShipping() {
    if (this.items.length === 0) return 0;
    const subtotal = this.getSubtotal();
    return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 250;
  },

  getTotal() {
    return this.getSubtotal() - this.getDiscount() + this.getShipping();
  },

  getCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  },

  applyCoupon(code) {
    const trimmed = (code || '').trim().toUpperCase();
    if (trimmed === 'TVARA10') {
      this.appliedCoupon = { code: 'TVARA10', discountPercent: 10 };
      this.save();
      return { success: true, message: '10% Inaugural Privilege applied!' };
    } else if (trimmed === 'ROYAL20') {
      this.appliedCoupon = { code: 'ROYAL20', discountPercent: 20 };
      this.save();
      return { success: true, message: '20% Heritage Festive discount applied!' };
    }
    return { success: false, message: 'Invalid coupon code. Try TVARA10' };
  },

  removeCoupon() {
    this.appliedCoupon = null;
    this.save();
    this.renderDrawer();
    if (typeof renderCartPage === 'function') renderCartPage();
    if (typeof renderCheckoutSummary === 'function') renderCheckoutSummary();
  },

  updateBadges() {
    const count = this.getCount();
    document.querySelectorAll('.cart-count-badge').forEach(badge => {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'inline-flex' : 'none';
    });
  },

  openDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-drawer-overlay');
    if (drawer && overlay) {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      this.renderDrawer();
    }
  },

  closeDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-drawer-overlay');
    if (drawer && overlay) {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  },

  renderDrawer() {
    const container = document.getElementById('cart-drawer-items');
    const subtotalEl = document.getElementById('cart-drawer-subtotal');
    const freeShippingBar = document.getElementById('free-shipping-progress');
    const freeShippingText = document.getElementById('free-shipping-text');
    const emptyState = document.getElementById('cart-drawer-empty');
    const footerEl = document.getElementById('cart-drawer-footer');

    if (!container) return;

    const subtotal = this.getSubtotal();

    // Free shipping threshold
    if (freeShippingBar && freeShippingText) {
      const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
      if (remaining <= 0 && this.items.length > 0) {
        freeShippingBar.style.width = '100%';
        freeShippingText.innerHTML = '<strong>✓ Free delivery</strong> on this order';
      } else if (this.items.length > 0) {
        const percent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
        freeShippingBar.style.width = `${percent}%`;
        freeShippingText.innerHTML = `Add <strong>₹${remaining.toLocaleString('en-IN')}</strong> more for <strong>free delivery</strong>`;
      } else {
        freeShippingBar.style.width = '0%';
        freeShippingText.innerHTML = `Free delivery on orders above <strong>₹${FREE_SHIPPING_THRESHOLD.toLocaleString('en-IN')}</strong>`;
      }
    }

    if (this.items.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.style.display = 'flex';
      if (footerEl) footerEl.style.display = 'none';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (footerEl) footerEl.style.display = 'block';

    container.innerHTML = this.items.map(item => `
      <div class="cart-drawer-item">
        <a href="product.html?id=${item.id}" class="cart-item-img-link">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" />
        </a>
        <div class="cart-item-details">
          <div class="cart-item-header">
            <span class="cart-item-category">${item.category}</span>
            <button class="cart-item-remove" onclick="Cart.removeItem(${item.id}, '${item.size}')" title="Remove item" aria-label="Remove item">
              &times;
            </button>
          </div>
          <a href="product.html?id=${item.id}" class="cart-item-title">${item.name}</a>
          <div class="cart-item-size">Size: <strong>${item.size}</strong></div>
          <div class="cart-item-price-row">
            <div class="cart-item-price">₹${(item.price * item.quantity).toLocaleString('en-IN')}${item.oldPrice ? ` <s>₹${(item.oldPrice * item.quantity).toLocaleString('en-IN')}</s>` : ''}</div>
            <div class="cart-item-quantity-ctrl">
              <button onclick="Cart.updateQuantity(${item.id}, '${item.size}', ${item.quantity - 1})" aria-label="Decrease quantity">-</button>
              <span>${item.quantity}</span>
              <button onclick="Cart.updateQuantity(${item.id}, '${item.size}', ${item.quantity + 1})" aria-label="Increase quantity">+</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    const saved = this.items.reduce((t, i) => t + Math.max((i.oldPrice || i.price) - i.price, 0) * i.quantity, 0);
    let savedEl = footerEl?.querySelector('.you-save');
    if (!savedEl && footerEl) {
      savedEl = document.createElement('p');
      savedEl.className = 'you-save';
      footerEl.querySelector('.cart-subtotal-row')?.after(savedEl);
    }
    if (savedEl) savedEl.textContent = saved ? `You save ₹${saved.toLocaleString('en-IN')}` : '';

    if (subtotalEl) {
      subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    }
  },

  bindEvents() {
    document.addEventListener('click', (e) => {
      // Cart drawer triggers
      if (e.target.closest('.cart-trigger-btn')) {
        e.preventDefault();
        this.openDrawer();
      }
      // Cart drawer close
      if (e.target.closest('#cart-drawer-close') || e.target.id === 'cart-drawer-overlay') {
        this.closeDrawer();
      }
    });

    // ESC key closes drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeDrawer();
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  Cart.init();
});
