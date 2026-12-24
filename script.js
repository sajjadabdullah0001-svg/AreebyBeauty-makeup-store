const FREE_SHIPPING_THRESHOLD = 65;
const FLAT_SHIPPING = 7;
const CART_KEY = 'areebybeauty_bag';
const ORDER_SEQ_KEY = 'areebybeauty_orders';

const PRODUCTS = [
  {
    id: 'ab-tint',
    sku: 'AB-101',
    name: 'Second-Skin Liquid Tint',
    category: 'Base',
    price: 48,
    size: '30 ml',
    finish: 'Natural satin',
    note: 'Bestseller',
    image: '/src/assets/images/makeup_foundation_bottle_1798125623200.jpg',
    description:
      'A sheer-to-medium everyday tint that evens out redness without hiding freckles or texture. Smooths on cleanly with fingers or a damp sponge.',
    ingredients: ['Olive squalane', 'Niacinamide 2%', 'Mineral iron oxides'],
    tip: 'Warm one pump on the back of your hand and press into the center of your face first.',
    shades: [
      { id: 'f1', name: '01 Porcelain Cool', hex: '#F1DEC9' },
      { id: 'f2', name: '03 Sand Neutral', hex: '#DFBE9F' },
      { id: 'f3', name: '06 Honey Warm', hex: '#C2956F' },
      { id: 'f4', name: '09 Amber Deep', hex: '#8F6041' },
    ],
  },
  {
    id: 'ab-lipstick',
    sku: 'AB-102',
    name: 'Satin Lip Bullet',
    category: 'Lips',
    price: 32,
    size: '3.5 g',
    finish: 'Soft satin',
    note: 'Bestseller',
    image: '/src/assets/images/makeup_satin_lipstick_1798125621670.jpg',
    description:
      'Comfortable cream pigment in a weighted matte metal case. One swipe gives full color without clinging to dry patches or leaving a heavy waxy layer.',
    ingredients: ['Meadowfoam seed oil', 'Shea butter', 'Vitamin E'],
    tip: 'Blot once with a tissue for a lived-in stain, or layer directly from the bullet for dinner.',
    shades: [
      { id: 'l1', name: 'Rosewood', hex: '#8C3E4A' },
      { id: 'l2', name: 'Garnet 04', hex: '#6F2633' },
      { id: 'l3', name: 'Spiced Fig', hex: '#9A5A4F' },
      { id: 'l4', name: 'Warm Nude', hex: '#B98778' },
    ],
  },
  {
    id: 'ab-blush',
    sku: 'AB-103',
    name: 'Everyday Cream Blush',
    category: 'Cheeks',
    price: 30,
    size: '5.5 g',
    finish: 'Fresh skin',
    note: '',
    image: '/src/assets/images/makeup_cheek_compact_1798125623214.jpg',
    description:
      'Soft balm blush in a pocket-sized mirror compact that melts straight into bare skin or over liquid tint without lifting base makeup underneath.',
    ingredients: ['Jojoba esters', 'Camellia oil', 'Silica'],
    tip: 'Tap along the apples of the cheeks and brush the leftover warmth across the bridge of your nose.',
    shades: [
      { id: 'c1', name: 'Terracotta Rose', hex: '#B36A63' },
      { id: 'c2', name: 'Soft Peony', hex: '#D08B8C' },
      { id: 'c3', name: 'Plum Dusk', hex: '#844956' },
    ],
  },
  {
    id: 'ab-palette',
    sku: 'AB-104',
    name: 'Neutral 4-Pan Shadow Palette',
    category: 'Eyes',
    price: 54,
    size: '6.0 g',
    finish: 'Matte & satin',
    note: 'Small batch',
    image: '/src/assets/images/makeup_eye_palette_1798125624523.jpg',
    description:
      'Four finely pressed shades chosen to cover weekday mornings and evenings out — champagne, warm taupe, brushed bronze, and deep espresso.',
    ingredients: ['Rice starch', 'Mica', 'Green tea extract'],
    tip: 'Sweep taupe through the crease and press espresso tightly along the upper lash line.',
    shades: [
      { id: 'e1', name: '01 Warm Neutral', hex: '#9B765B' },
      { id: 'e2', name: '02 Cool Taupe', hex: '#8A7B77' },
    ],
  },
  {
    id: 'ab-lip-oil',
    sku: 'AB-105',
    name: 'Tinted Berry Lip Oil',
    category: 'Lips',
    price: 26,
    size: '7.0 ml',
    finish: 'Sheer gloss',
    note: 'New',
    image: '/src/assets/images/makeup_lip_oil_brush_1798125625083.jpg',
    description:
      'Cushiony plant-oil tint with a subtle sheer berry wash and glass shine — never sticky in wind or heavy over lip liner.',
    ingredients: ['Raspberry seed oil', 'Peptides', 'Squalane'],
    tip: 'Wear alone during the day or dab a drop on the center of Satin Lip Bullet.',
    shades: [
      { id: 'o1', name: 'Sheer Berry', hex: '#9D4858' },
      { id: 'o2', name: 'Clear Dew', hex: '#E6D6D3' },
      { id: 'o3', name: 'Petal Tint', hex: '#C9838A' },
    ],
  },
  {
    id: 'ab-brush',
    sku: 'AB-106',
    name: 'Soft Cheek Blending Brush',
    category: 'Tools',
    price: 38,
    size: 'Vegan bristles',
    finish: 'Soft diffused',
    note: '',
    image: '/src/assets/images/makeup_lip_oil_brush_1798125625083.jpg',
    description:
      'Balanced matte charcoal handle paired with gently tapered synthetic bristles that buff cream blush and tint seamlessly in seconds.',
    ingredients: ['Synthetic taklon', 'FSC birch wood', 'Matte aluminum ferrule'],
    tip: 'Wash once a week with lukewarm water and mild soap, then lay flat to dry.',
    shades: [{ id: 't1', name: 'Matte Charcoal', hex: '#2B2927' }],
  },
];

let activeCategory = 'All';
let searchQuery = '';
const selectedShades = {};
let activeModalProduct = null;
let lastReceipt = null;
let bag = loadBag();

function loadBag() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((row) => row && typeof row.id === 'string' && Number.isInteger(row.qty) && row.qty > 0)
      .map((row) => ({
        id: row.id,
        shadeId: typeof row.shadeId === 'string' ? row.shadeId : '',
        qty: Math.min(10, row.qty),
      }))
      .filter((row) => PRODUCTS.some((p) => p.id === row.id));
  } catch {
    return [];
  }
}

function saveBag() {
  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(bag));
  } catch {
    // storage might be blocked in private browsing
  }
}

function generateOrderRef() {
  try {
    const last = Number(window.localStorage.getItem(ORDER_SEQ_KEY) || '1023');
    const next = Number.isFinite(last) ? last + 1 : 1024;
    window.localStorage.setItem(ORDER_SEQ_KEY, String(next));
    return `AB-${next}`;
  } catch {
    return 'AB-1024';
  }
}

function findProduct(id) {
  return PRODUCTS.find((item) => item.id === id) || null;
}

function getShade(product) {
  const id = selectedShades[product.id];
  return product.shades.find((s) => s.id === id) || product.shades[0];
}

function syncCanonicalUrl() {
  const url = `${window.location.origin}${window.location.pathname}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;

  let ogUrl = document.querySelector('meta[property="og:url"]');
  if (!ogUrl) {
    ogUrl = document.createElement('meta');
    ogUrl.setAttribute('property', 'og:url');
    document.head.appendChild(ogUrl);
  }
  ogUrl.content = url;
}

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyState');
  const query = searchQuery.trim().toLowerCase();

  const matches = PRODUCTS.filter((product) => {
    const inCategory = activeCategory === 'All' || product.category === activeCategory;
    if (!inCategory) return false;
    if (!query) return true;
    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.finish.toLowerCase().includes(query) ||
      product.shades.some((s) => s.name.toLowerCase().includes(query))
    );
  });

  grid.replaceChildren();
  empty.hidden = matches.length > 0;

  matches.forEach((product) => {
    const shade = getShade(product);
    const card = make('article', 'product-card');
    const top = make('div');

    const imgBtn = make('button', 'product-image-btn');
    imgBtn.type = 'button';
    imgBtn.addEventListener('click', () => openModal(product));
    const img = document.createElement('img');
    img.src = product.image;
    img.alt = `${product.name} in ${shade.name}`;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    imgBtn.appendChild(img);
    top.appendChild(imgBtn);

    const metaRow = make('div', 'product-meta-row');
    metaRow.appendChild(make('span', '', product.category));
    if (product.note) {
      metaRow.appendChild(make('span', 'product-note', product.note));
    }
    top.appendChild(metaRow);

    const titleRow = make('div', 'product-title-row');
    const heading = make('h3', 'product-name');
    const titleBtn = make('button', '', product.name);
    titleBtn.type = 'button';
    titleBtn.addEventListener('click', () => openModal(product));
    heading.appendChild(titleBtn);
    titleRow.appendChild(heading);
    titleRow.appendChild(make('span', 'product-price tabular-nums', `$${product.price}`));
    top.appendChild(titleRow);

    top.appendChild(make('p', 'product-sub', `${product.finish} · ${product.size}`));

    const swatchWrap = make('div', 'swatch-wrap');
    const swatchRow = make('div', 'swatch-row');
    swatchRow.setAttribute('role', 'group');
    swatchRow.setAttribute('aria-label', `Shades for ${product.name}`);

    product.shades.forEach((option) => {
      const btn = make('button', `swatch-btn${option.id === shade.id ? ' is-active' : ''}`);
      btn.type = 'button';
      btn.style.backgroundColor = option.hex;
      btn.title = option.name;
      btn.setAttribute('aria-label', `Choose ${option.name}`);
      btn.addEventListener('click', () => {
        selectedShades[product.id] = option.id;
        renderProducts();
      });
      swatchRow.appendChild(btn);
    });

    swatchWrap.appendChild(swatchRow);
    swatchWrap.appendChild(make('span', 'swatch-label', shade.name));
    top.appendChild(swatchWrap);

    card.appendChild(top);

    const addBtn = make('button', 'btn btn-outline', 'Add to bag');
    addBtn.type = 'button';
    addBtn.addEventListener('click', () => addToBag(product.id, shade.id));
    card.appendChild(addBtn);

    grid.appendChild(card);
  });
}

function setCategory(category, shouldScroll) {
  activeCategory = category;
  document.querySelectorAll('#categoryTabs .tab-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.category === category);
  });
  document.querySelectorAll('.nav-links .nav-link').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.navCategory === category);
  });
  renderProducts();
  if (shouldScroll) {
    document.getElementById('collection').scrollIntoView({ behavior: 'smooth' });
  }
}

function openModal(product) {
  activeModalProduct = product;
  fillModal();
  document.getElementById('productModalBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
}

function fillModal() {
  if (!activeModalProduct) return;
  const product = activeModalProduct;
  const shade = getShade(product);

  const img = document.getElementById('modalProductImg');
  img.src = product.image;
  img.alt = `${product.name} in ${shade.name}`;

  document.getElementById('modalProductMeta').textContent = `${product.category} · ${product.sku}`;
  document.getElementById('modalProductTitle').textContent = product.name;
  document.getElementById('modalProductPrice').textContent = `$${product.price} · ${product.size}`;
  document.getElementById('modalProductDesc').textContent = product.description;
  document.getElementById('modalShadeName').textContent = shade.name;
  document.getElementById('modalProductFinish').textContent = product.finish;
  document.getElementById('modalProductIngredients').textContent = product.ingredients.join(', ');
  document.getElementById('modalProductTip').textContent = product.tip;
  document.getElementById('modalAddToBagBtn').textContent = `Add to bag — $${product.price}`;

  const swatchRow = document.getElementById('modalSwatchRow');
  swatchRow.replaceChildren();
  product.shades.forEach((option) => {
    const btn = make('button', `swatch-btn${option.id === shade.id ? ' is-active' : ''}`);
    btn.type = 'button';
    btn.style.backgroundColor = option.hex;
    btn.title = option.name;
    btn.setAttribute('aria-label', `Choose ${option.name}`);
    btn.addEventListener('click', () => {
      selectedShades[product.id] = option.id;
      fillModal();
      renderProducts();
    });
    swatchRow.appendChild(btn);
  });
}

function closeModal() {
  activeModalProduct = null;
  document.getElementById('productModalBackdrop').hidden = true;
  if (document.getElementById('bagDrawerBackdrop').hidden) {
    document.body.style.overflow = '';
  }
}

function computeTotals() {
  let count = 0;
  let subtotal = 0;
  const lines = [];

  bag.forEach((entry) => {
    const product = findProduct(entry.id);
    if (!product) return;
    const shade = product.shades.find((s) => s.id === entry.shadeId) || product.shades[0];
    const lineTotal = product.price * entry.qty;
    count += entry.qty;
    subtotal += lineTotal;
    lines.push({ product, shade, qty: entry.qty, lineTotal });
  });

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING;
  return { count, subtotal, shipping, total: subtotal + shipping, lines };
}

function refreshCounts() {
  const { count } = computeTotals();
  document.getElementById('bagCount').textContent = String(count);
  document.getElementById('drawerCount').textContent = String(count);
}

function addToBag(id, shadeId) {
  lastReceipt = null;
  const existing = bag.find((row) => row.id === id && row.shadeId === shadeId);
  if (existing) {
    existing.qty = Math.min(10, existing.qty + 1);
  } else {
    bag.push({ id, shadeId, qty: 1 });
  }
  saveBag();
  openBag();
}

function changeQty(id, shadeId, delta) {
  bag = bag
    .map((row) => (row.id === id && row.shadeId === shadeId ? { ...row, qty: row.qty + delta } : row))
    .filter((row) => row.qty > 0 && row.qty <= 10);
  saveBag();
  renderBag();
}

function removeLine(id, shadeId) {
  bag = bag.filter((row) => !(row.id === id && row.shadeId === shadeId));
  saveBag();
  renderBag();
}

function openBag() {
  renderBag();
  document.getElementById('bagDrawerBackdrop').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeBag() {
  document.getElementById('bagDrawerBackdrop').hidden = true;
  if (document.getElementById('productModalBackdrop').hidden) {
    document.body.style.overflow = '';
  }
}

function renderBag() {
  const body = document.getElementById('drawerBody');
  const shippingBar = document.getElementById('shippingBar');
  const shippingText = document.getElementById('shippingText');
  const fill = document.getElementById('shippingProgressFill');

  const { subtotal, shipping, total, lines } = computeTotals();
  refreshCounts();
  body.replaceChildren();

  if (lastReceipt) {
    shippingBar.hidden = true;
    const wrap = make('div');
    wrap.appendChild(make('p', 'receipt-title', `Order ${lastReceipt.orderId} received`));
    wrap.appendChild(
      make(
        'p',
        'receipt-copy',
        `Thanks, ${lastReceipt.name}. We will pack your shades for ${lastReceipt.city} and send updates to ${lastReceipt.email}.`,
      ),
    );

    const box = make('div', 'receipt-box');
    lastReceipt.lines.forEach((line) => {
      const row = make('div', 'receipt-line');
      row.appendChild(make('span', '', `${line.qty}× ${line.name} (${line.shadeName})`));
      row.appendChild(make('span', 'tabular-nums', `$${line.lineTotal}`));
      box.appendChild(row);
    });
    box.appendChild(make('div', 'receipt-divider'));
    const shipRow = make('div', 'receipt-line');
    shipRow.appendChild(make('span', '', 'Shipping'));
    shipRow.appendChild(make('span', 'tabular-nums', lastReceipt.shipping === 0 ? 'Free' : `$${lastReceipt.shipping}`));
    box.appendChild(shipRow);
    const totalRow = make('div', 'receipt-line');
    totalRow.appendChild(make('strong', '', `Total (${lastReceipt.payment})`));
    totalRow.appendChild(make('strong', 'tabular-nums', `$${lastReceipt.total}`));
    box.appendChild(totalRow);
    wrap.appendChild(box);

    const doneBtn = make('button', 'btn btn-primary btn-full', 'Keep browsing');
    doneBtn.type = 'button';
    doneBtn.addEventListener('click', () => {
      lastReceipt = null;
      closeBag();
    });
    wrap.appendChild(doneBtn);
    body.appendChild(wrap);
    return;
  }

  if (lines.length === 0) {
    shippingBar.hidden = true;
    const empty = make('div', 'empty-bag');
    empty.appendChild(make('strong', '', 'Your bag is empty'));
    empty.appendChild(make('p', '', 'Start with a skin tint, lipstick, or cream blush.'));
    const browseBtn = make('button', 'btn btn-outline', 'Browse the shop');
    browseBtn.type = 'button';
    browseBtn.addEventListener('click', closeBag);
    empty.appendChild(browseBtn);
    body.appendChild(empty);
    return;
  }

  shippingBar.hidden = false;
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  shippingText.textContent =
    remaining === 0
      ? 'Free delivery unlocked on this order.'
      : `Add $${remaining} more for free delivery.`;
  fill.style.width = `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`;

  const list = make('ul', 'cart-list');
  lines.forEach((line) => {
    const li = make('li', 'cart-line');
    const thumb = document.createElement('img');
    thumb.className = 'cart-thumb';
    thumb.src = line.product.image;
    thumb.alt = line.product.name;
    thumb.referrerPolicy = 'no-referrer';
    li.appendChild(thumb);

    const details = make('div', 'cart-details');
    const top = make('div', 'cart-top');
    const info = make('div');
    info.appendChild(make('p', 'cart-name', line.product.name));
    info.appendChild(make('p', 'cart-shade', line.shade.name));
    top.appendChild(info);
    top.appendChild(make('span', 'product-price tabular-nums', `$${line.lineTotal}`));
    details.appendChild(top);

    const actions = make('div', 'cart-actions');
    const stepper = make('div', 'qty-stepper');
    const minus = make('button', '', '−');
    minus.type = 'button';
    minus.setAttribute('aria-label', `Decrease quantity of ${line.product.name}`);
    minus.addEventListener('click', () => changeQty(line.product.id, line.shade.id, -1));
    const countEl = make('span', 'tabular-nums', String(line.qty));
    const plus = make('button', '', '+');
    plus.type = 'button';
    plus.setAttribute('aria-label', `Increase quantity of ${line.product.name}`);
    plus.addEventListener('click', () => changeQty(line.product.id, line.shade.id, 1));
    stepper.appendChild(minus);
    stepper.appendChild(countEl);
    stepper.appendChild(plus);
    actions.appendChild(stepper);

    const removeBtn = make('button', 'remove-btn', 'Remove');
    removeBtn.type = 'button';
    removeBtn.addEventListener('click', () => removeLine(line.product.id, line.shade.id));
    actions.appendChild(removeBtn);

    details.appendChild(actions);
    li.appendChild(details);
    list.appendChild(li);
  });
  body.appendChild(list);

  const form = make('form', 'checkout-form');
  form.noValidate = true;
  form.appendChild(make('p', 'checkout-heading', 'Delivery details'));

  const nameInput = make('input', 'form-input');
  nameInput.type = 'text';
  nameInput.placeholder = 'Full name';
  nameInput.setAttribute('aria-label', 'Full name');
  form.appendChild(nameInput);

  const emailInput = make('input', 'form-input');
  emailInput.type = 'email';
  emailInput.placeholder = 'Email address';
  emailInput.setAttribute('aria-label', 'Email address');
  form.appendChild(emailInput);

  const row = make('div', 'form-row');
  const cityInput = make('input', 'form-input');
  cityInput.type = 'text';
  cityInput.placeholder = 'City';
  cityInput.setAttribute('aria-label', 'City');

  const paymentSelect = make('select', 'form-select');
  paymentSelect.setAttribute('aria-label', 'Payment method');
  const cod = make('option', '', 'Cash on Delivery');
  cod.value = 'Cash on Delivery';
  const transfer = make('option', '', 'Bank Transfer');
  transfer.value = 'Bank Transfer';
  paymentSelect.appendChild(cod);
  paymentSelect.appendChild(transfer);
  row.appendChild(cityInput);
  row.appendChild(paymentSelect);
  form.appendChild(row);

  const summary = make('div', 'summary-rows');
  const subRow = make('div', 'summary-row');
  subRow.appendChild(make('span', '', 'Subtotal'));
  subRow.appendChild(make('span', 'tabular-nums', `$${subtotal}`));
  const shipRow = make('div', 'summary-row');
  shipRow.appendChild(make('span', '', 'Delivery'));
  shipRow.appendChild(make('span', 'tabular-nums', shipping === 0 ? 'Free' : `$${shipping}`));
  const totalRow = make('div', 'summary-row summary-total');
  totalRow.appendChild(make('span', '', 'Total'));
  totalRow.appendChild(make('span', 'tabular-nums', `$${total}`));
  summary.appendChild(subRow);
  summary.appendChild(shipRow);
  summary.appendChild(totalRow);
  form.appendChild(summary);

  const errorEl = make('p', 'form-error');
  errorEl.hidden = true;
  form.appendChild(errorEl);

  const submitBtn = make('button', 'btn btn-primary btn-full', `Place order — $${total}`);
  submitBtn.type = 'submit';
  form.appendChild(submitBtn);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const city = cityInput.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (name.length < 2) {
      errorEl.textContent = 'Please add your name.';
      errorEl.hidden = false;
      return;
    }
    if (!validEmail.test(email)) {
      errorEl.textContent = 'Please enter a valid email address.';
      errorEl.hidden = false;
      return;
    }
    if (city.length < 2) {
      errorEl.textContent = 'Please add your delivery city.';
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    lastReceipt = {
      orderId: generateOrderRef(),
      name,
      email,
      city,
      payment: paymentSelect.value,
      lines: lines.map((line) => ({
        name: line.product.name,
        shadeName: line.shade.name,
        qty: line.qty,
        lineTotal: line.lineTotal,
      })),
      subtotal,
      shipping,
      total,
    };
    bag = [];
    saveBag();
    renderBag();
  });

  body.appendChild(form);
}

function initFaq() {
  document.querySelectorAll('.faq-item').forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    const plus = item.querySelector('.faq-plus');
    trigger.addEventListener('click', () => {
      const open = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
      plus.textContent = open ? '+' : '−';
    });
  });
}

function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  const input = document.getElementById('newsletterEmail');
  const feedback = document.getElementById('newsletterFeedback');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!valid.test(email)) {
      feedback.textContent = 'Please enter a valid email address.';
      feedback.className = 'newsletter-feedback is-error';
      feedback.hidden = false;
      return;
    }
    feedback.textContent = 'Thanks — you are on the list for restock notes.';
    feedback.className = 'newsletter-feedback is-ok';
    feedback.hidden = false;
    input.value = '';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  syncCanonicalUrl();
  renderProducts();
  refreshCounts();
  initFaq();
  initNewsletter();

  document.getElementById('closeAnnouncement').addEventListener('click', () => {
    document.getElementById('announcementBar').hidden = true;
  });

  document.getElementById('exploreFeaturedBtn').addEventListener('click', () => {
    openModal(PRODUCTS[0]);
  });

  document.querySelectorAll('#categoryTabs .tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category, false));
  });

  document.querySelectorAll('[data-nav-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setCategory(btn.dataset.navCategory, true);
      document.getElementById('mobileNav').hidden = true;
      document.getElementById('mobileMenuBtn').setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('mobileMenuBtn').addEventListener('click', (e) => {
    const mobileNav = document.getElementById('mobileNav');
    const willHide = !mobileNav.hidden;
    mobileNav.hidden = willHide;
    e.currentTarget.setAttribute('aria-expanded', String(!willHide));
  });

  document.getElementById('productSearch').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('productModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'productModalBackdrop') closeModal();
  });
  document.getElementById('modalAddToBagBtn').addEventListener('click', () => {
    if (!activeModalProduct) return;
    const shade = getShade(activeModalProduct);
    const id = activeModalProduct.id;
    closeModal();
    addToBag(id, shade.id);
  });

  document.getElementById('openBagBtn').addEventListener('click', openBag);
  document.getElementById('closeBagBtn').addEventListener('click', closeBag);
  document.getElementById('bagDrawerBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'bagDrawerBackdrop') closeBag();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      closeBag();
    }
  });
});
