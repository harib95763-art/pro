/* Buying flow: product page, bag and checkout */
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  const rupees = n => `₹${n.toLocaleString('en-IN')}`;
  const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };
  if (!['product.html', 'cart.html', 'checkout.html'].includes(page)) return;
  document.body.classList.add('shop', 'shop-' + page.replace('.html', ''));

  /* Bag > Address > Payment */
  if (page !== 'product.html') {
    const head = document.querySelector('main .section-header');
    const now = page === 'cart.html' ? 0 : 1;
    const steps = el('ol', 'buy-steps', ['Bag', 'Address', 'Payment'].map((s, i) =>
      `<li class="${i < now ? 'done' : i === now ? 'now' : ''}"${i === now ? ' aria-current="step"' : ''}>${i === 0 && now ? '<a href="cart.html">Bag</a>' : s}</li>`).join(''));
    head?.before(steps);
    const h = head?.querySelector('.section-title');
    if (h && page === 'checkout.html') h.textContent = 'Checkout';
    if (h && page === 'cart.html') h.firstChild.textContent = 'Your bag ';
  }

  /* Total and main button, fixed to the bottom on phones */
  function payBar(label, onTap, totalId) {
    const bar = el('div', 'pay-bar', `<div><strong></strong><span>Total</span></div><button type="button" class="btn btn-primary">${label}</button>`);
    const total = document.getElementById(totalId);
    const sync = () => {
      bar.querySelector('strong').textContent = total.textContent;
      bar.hidden = !Cart.items.length;
    };
    new MutationObserver(sync).observe(total, { childList: true, characterData: true, subtree: true });
    bar.querySelector('button').addEventListener('click', onTap);
    document.body.append(bar);
    setTimeout(sync, 0);
    return sync;
  }

  document.addEventListener('DOMContentLoaded', () => setTimeout(() => {
    if (page === 'product.html') {
      const bar = document.getElementById('pdp-mobile-sticky-bar');
      const heart = document.getElementById('pdp-wishlist-btn');
      if (bar && heart) {
        const save = el('button', 'bar-heart', '♡');
        save.type = 'button';
        save.setAttribute('aria-label', 'Add to wishlist');
        const paint = () => { const on = heart.classList.contains('active') || heart.textContent.includes('♥'); save.textContent = on ? '♥' : '♡'; save.classList.toggle('on', on); };
        save.addEventListener('click', () => { heart.click(); paint(); });
        bar.prepend(save);
        paint();
      }
      // "You save" line under the price
      const num = id => Number((document.getElementById(id)?.textContent || '').replace(/[^\d]/g, ''));
      const off = num('pdp-old-price') - num('pdp-price');
      if (off > 0) document.querySelector('.pdp-price-row')?.after(el('p', 'you-save', `You save ${rupees(off)}`));
      return;
    }

    if (page === 'cart.html') {
      const summary = document.querySelector('.order-summary-card');
      const line = el('p', 'you-save');
      summary.querySelector('.summary-line.total').after(line);
      const saved = () => {
        const n = Cart.items.reduce((t, i) => t + Math.max((i.oldPrice || i.price) - i.price, 0) * i.quantity, 0) + Cart.getDiscount();
        line.textContent = n > 0 ? `You save ${rupees(n)} on this order` : '';
      };
      const sync = payBar('Place order', () => location.assign('checkout.html'), 'cart-page-total');
      new MutationObserver(() => { saved(); sync(); }).observe(document.getElementById('cart-page-items'), { childList: true });
      saved();
    } else {
      const form = document.getElementById('checkout-form');
      payBar('Place order', () => form.requestSubmit(), 'checkout-total');
      // Move the step marker to Payment once the person reaches that part
      const steps = document.querySelectorAll('.buy-steps li');
      const pay = form.querySelectorAll('.checkout-box')[2];
      new IntersectionObserver(([e]) => {
        const on = e.isIntersecting || e.boundingClientRect.top < 0;
        steps[1].className = on ? 'done' : 'now';
        steps[2].className = on ? 'now' : '';
      }, { rootMargin: '0px 0px -40% 0px' }).observe(pay);
      // Right keyboards and autofill on phones
      const hints = { 'cust-name': ['name'], 'cust-phone': ['tel', 'numeric'], 'cust-email': ['email'], 'cust-address': ['street-address'], 'cust-city': ['address-level2'], 'cust-pincode': ['postal-code', 'numeric'] };
      for (const [id, [auto, mode]] of Object.entries(hints)) {
        const f = document.getElementById(id);
        f.autocomplete = auto;
        if (mode) f.inputMode = mode;
      }
    }
  }, 0));
})();
