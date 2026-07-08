/* ================================================================
   SCRIPT.JS - CHARMINGPARTS
   ================================================================ */

/* ================================================================
   DATA PRODUK (Fallback jika API gagal)
   ================================================================ */
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    name: "Battery Pack 48V",
    category: "Baterai",
    price: 2850000,
    stock: 24,
    icon: "battery",
    image: "image/products/battery-48v.jpg",
    desc: "Baterai lithium 48V dengan daya tahan tinggi untuk kendaraan listrik harian.",
    specs: { "Tegangan": "48V", "Kapasitas": "20Ah", "Tipe Sel": "Lithium-ion", "Garansi": "12 Bulan" }
  },
  {
    id: 2,
    name: "Battery Pack 72V",
    category: "Baterai",
    price: 4250000,
    stock: 16,
    icon: "battery",
    image: "image/products/battery-72v.jpg",
    desc: "Baterai 72V untuk performa jarak jauh dengan efisiensi energi optimal.",
    specs: { "Tegangan": "72V", "Kapasitas": "30Ah", "Tipe Sel": "Lithium-ion", "Garansi": "12 Bulan" }
  },
  {
    id: 3,
    name: "BMS Smart Controller",
    category: "Baterai",
    price: 650000,
    stock: 40,
    icon: "chip",
    image: "image/products/bms.jpg",
    desc: "Modul Battery Management System untuk menjaga keseimbangan dan keamanan sel baterai.",
    specs: { "Tipe": "Smart BMS", "Sel Didukung": "13S–20S", "Proteksi": "Overcharge & Short Circuit", "Garansi": "6 Bulan" }
  },
  {
    id: 4,
    name: "Hub Motor 1000W",
    category: "Motor Listrik",
    price: 1850000,
    stock: 18,
    icon: "motor",
    image: "image/products/hub-motor-1000w.jpg",
    desc: "Motor hub 1000W cocok untuk sepeda dan skuter listrik harian.",
    specs: { "Daya": "1000 Watt", "Tegangan": "48V", "Tipe": "Brushless DC", "Garansi": "12 Bulan" }
  },
  {
    id: 5,
    name: "Hub Motor 2000W",
    category: "Motor Listrik",
    price: 3100000,
    stock: 9,
    icon: "motor",
    image: "image/products/hub-motor-2000w.jpg",
    desc: "Motor hub 2000W dengan torsi besar, ideal untuk kendaraan listrik performa tinggi.",
    specs: { "Daya": "2000 Watt", "Tegangan": "72V", "Tipe": "Brushless DC", "Garansi": "12 Bulan" }
  },
  {
    id: 6,
    name: "Mid Drive Motor",
    category: "Motor Listrik",
    price: 3600000,
    stock: 7,
    icon: "motor",
    image: "image/products/mid-drive-motor.jpg",
    desc: "Motor penggerak tengah dengan efisiensi tinggi dan distribusi bobot lebih seimbang.",
    specs: { "Daya": "1500 Watt", "Tegangan": "48–72V", "Tipe": "Mid Drive", "Garansi": "12 Bulan" }
  },
  {
    id: 7,
    name: "Controller 48V",
    category: "Controller",
    price: 980000,
    stock: 30,
    icon: "chip",
    image: "image/products/48v controller.jpg",
    desc: "Controller motor 48V dengan pengaturan kecepatan dan proteksi arus berlebih.",
    specs: { "Tegangan": "48V", "Arus Maks": "30A", "Tipe": "Sine Wave", "Garansi": "6 Bulan" }
  },
  {
    id: 8,
    name: "Controller 72V",
    category: "Controller",
    price: 1250000,
    stock: 22,
    icon: "chip",
    image: "image/products/72v controller.jpg",
    desc: "Controller 72V untuk performa motor lebih responsif dan stabil.",
    specs: { "Tegangan": "72V", "Arus Maks": "40A", "Tipe": "Sine Wave", "Garansi": "6 Bulan" }
  },
  {
    id: 9,
    name: "Fast Charger 48V",
    category: "Sistem Pengisian",
    price: 720000,
    stock: 35,
    icon: "charger",
    image: "image/products/fast charger.jpg",
    desc: "Charger cepat untuk mengisi daya baterai dalam waktu singkat tanpa mengurangi umur sel.",
    specs: { "Tegangan Input": "100–240V", "Output": "48V/5A", "Waktu Isi": "± 2 Jam", "Garansi": "6 Bulan" }
  },
  {
    id: 10,
    name: "Smart Charger",
    category: "Sistem Pengisian",
    price: 540000,
    stock: 3,
    icon: "charger",
    image: "image/products/smart charger.jpg",
    desc: "Charger pintar dengan indikator otomatis dan proteksi pengisian berlebih.",
    specs: { "Tegangan Input": "100–240V", "Output": "48V/3A", "Indikator": "LED Otomatis", "Garansi": "6 Bulan" }
  },
  {
    id: 11,
    name: "Digital Speedometer",
    category: "Aksesoris",
    price: 310000,
    stock: 50,
    icon: "gauge",
    image: "image/products/spedometer.jpg",
    desc: "Speedometer digital dengan tampilan jelas untuk memantau kecepatan dan daya baterai.",
    specs: { "Tipe": "Digital LCD", "Fitur": "Indikator Baterai", "Tahan Air": "IP65", "Garansi": "3 Bulan" }
  },
  {
    id: 12,
    name: "Throttle Electric",
    category: "Aksesoris",
    price: 145000,
    stock: 60,
    icon: "throttle",
    image: "image/products/throtle.jpg",
    desc: "Tarikan gas elektrik yang responsif dan nyaman digenggam untuk penggunaan harian.",
    specs: { "Tipe": "Half Grip", "Tegangan": "Universal 36–72V", "Material": "ABS + Karet", "Garansi": "3 Bulan" }
  }
];

/* ================================================================
   DATA TESTIMONI
   ================================================================ */
const TESTIMONIALS = [
  { name: "Bengkel EV Nusantara", role: "Mitra Bengkel", rating: 5, text: "Sparepart selalu tersedia dan kualitasnya konsisten. Sangat membantu operasional bengkel kami sehari-hari." },
  { name: "Komunitas Motor Listrik", role: "Komunitas", rating: 5, text: "Harga kompetitif dan pengiriman cepat. Anggota komunitas kami banyak yang jadi pelanggan tetap." },
  { name: "Arif Wibowo", role: "Pelanggan Individu", rating: 4, text: "Baterai yang saya beli awet dan performanya sesuai spesifikasi. Pelayanan juga ramah dan responsif." },
  { name: "Rizky Pratama", role: "Teknisi EV", rating: 5, text: "BMS Smart Controller dari sini kualitasnya bagus, proteksinya bekerja dengan baik. Sangat direkomendasikan!" },
  { name: "Bengkel Setrum Jaya", role: "Mitra Bengkel", rating: 5, text: "Stok lengkap untuk hampir semua kebutuhan motor listrik. Jadi langganan utama bengkel kami." },
  { name: "Dewi Anggraini", role: "Pengguna Skuter Listrik", rating: 4, text: "Proses checkout mudah dipahami dan respons admin cepat saat saya bertanya soal produk." }
];

/* ================================================================
   IKON SVG (fallback)
   ================================================================ */
const ICONS = {
  battery: `<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="7" width="16" height="10" rx="2"/><rect x="20" y="10" width="2" height="4" fill="currentColor" stroke="none"/><path d="M7 10v4M11 10v4"/></svg>`,
  motor:   `<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none"/><path d="M12 4v2M12 18v2M4 12h2M18 12h2"/></svg>`,
  chip:    `<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
  charger: `<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>`,
  gauge:   `<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 18a7 7 0 1 1 14 0"/><path d="M12 18 16 11"/><circle cx="12" cy="18" r="1.4" fill="currentColor" stroke="none"/></svg>`,
  throttle:`<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2" y="9" width="14" height="6" rx="3"/><path d="M16 10h4a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-4"/></svg>`
};

/* ================================================================
   STATE
   ================================================================ */
let PRODUCTS = [...FALLBACK_PRODUCTS];
let cart = [];
let currentSearch = "";
let currentCategory = "all";
let currentSort = "default";
let isProcessing = false;

/* ================================================================
   CSRF TOKEN
   ================================================================ */
function getCsrfToken() {
    return document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';
}

/* ================================================================
   API FUNCTIONS
   ================================================================ */
async function fetchProductsFromAPI() {
    try {
        const response = await fetch('/api/products');
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        
        // Map data dari API ke format yang digunakan
        PRODUCTS = data.map(product => ({
            id: product.id,
            name: product.name,
            category: product.category,
            price: parseFloat(product.price),
            stock: product.stock,
            icon: product.icon || 'battery',
            image: product.image || '',
            desc: product.description || '',
            specs: product.specs || {}
        }));
        
        return PRODUCTS;
    } catch (error) {
        console.error('Error fetching products:', error);
        // Gunakan fallback jika API gagal
        PRODUCTS = [...FALLBACK_PRODUCTS];
        return PRODUCTS;
    }
}

async function createOrder(orderData) {
    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': getCsrfToken()
            },
            body: JSON.stringify(orderData)
        });
        
        if (!response.ok) throw new Error('Order creation failed');
        return await response.json();
    } catch (error) {
        console.error('Error creating order:', error);
        throw error;
    }
}

/* ================================================================
   UTILITY
   ================================================================ */
function formatRupiah(v) {
  return "Rp " + v.toLocaleString("id-ID");
}

function renderProductImage(p, iconSize = 48) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
            <span style="display:none; align-items:center; justify-content:center;">${iconSized(p.icon, iconSize)}</span>`;
  }
  return iconSized(p.icon, iconSize);
}

function iconSized(key, size) {
  const icon = ICONS[key] || "";
  return icon.replace(/width="\d+" height="\d+"/g, `width="${size}" height="${size}"`);
}

/* ================================================================
   RENDER KATALOG
   ================================================================ */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const emptyState = document.getElementById("emptyState");

  let list = PRODUCTS.filter(p => currentCategory === "all" || p.category === currentCategory);

  if (currentSearch.trim() !== "") {
    const q = currentSearch.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
  }

  if (currentSort === "price-asc")  list = [...list].sort((a, b) => a.price - b.price);
  if (currentSort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);

  emptyState.hidden = list.length !== 0;

  grid.innerHTML = list.map(p => {
    const stockLabel = p.stock === 0 ? "Habis" : p.stock <= 5 ? `Sisa ${p.stock}` : `Stok ${p.stock}`;
    const stockClass = p.stock === 0 ? "out" : p.stock <= 5 ? "low" : "";
    return `
      <article class="product-card" data-animate="fade-up">
        <div class="product-card__image">
          ${renderProductImage(p, 48)}
          <span class="product-card__stock ${stockClass}">${stockLabel}</span>
        </div>
        <div class="product-card__body">
          <span class="product-card__cat">${p.category}</span>
          <h3 class="product-card__name">${p.name}</h3>
          <p class="product-card__desc">${p.desc}</p>
          <p class="product-card__price">${formatRupiah(p.price)}</p>
          <div class="product-card__actions">
            <button class="btn btn--ghost" onclick="openProductModal(${p.id})">Detail</button>
            <button class="btn btn--primary" onclick="addToCart(${p.id})" ${p.stock === 0 ? "disabled" : ""}>+ Keranjang</button>
          </div>
        </div>
      </article>`;
  }).join("");

  observeAnimatedElements();
}

/* ================================================================
   LOAD PRODUCTS FROM API
   ================================================================ */
async function loadProducts() {
    try {
        await fetchProductsFromAPI();
        renderProducts();
    } catch (error) {
        console.error('Failed to load products:', error);
        // Gunakan fallback
        PRODUCTS = [...FALLBACK_PRODUCTS];
        renderProducts();
    }
}

/* ================================================================
   MODAL PRODUK
   ================================================================ */
function openProductModal(id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;

  const specsHtml = Object.entries(p.specs)
    .map(([k, v]) => `<li><span>${k}</span><span>${v}</span></li>`)
    .join("");

  let stockBadge = "";
  if (p.stock === 0)       stockBadge = `<span class="modal__stock-badge out">● Stok habis</span>`;
  else if (p.stock <= 5)   stockBadge = `<span class="modal__stock-badge low">● Sisa ${p.stock} unit</span>`;
  else                     stockBadge = `<span class="modal__stock-badge available">● Tersedia (${p.stock} unit)</span>`;

  document.getElementById("modalBody").innerHTML = `
    <div class="modal__image">
      ${renderProductImage(p, 120)}
    </div>
    <div class="modal__info">
      <span class="product-card__cat">${p.category}</span>
      <h3 id="modalTitle">${p.name}</h3>
      <p class="modal__price">${formatRupiah(p.price)}</p>
      <ul class="modal__specs">${specsHtml}</ul>
      <p class="modal__desc">${p.desc}</p>
      ${stockBadge}
      <button class="btn btn--primary btn--block" style="margin-top:6px;"
        onclick="addToCart(${p.id}); closeProductModal();"
        ${p.stock === 0 ? "disabled" : ""}>
        Tambah ke Keranjang
      </button>
    </div>`;

  const overlay = document.getElementById("productModal");
  overlay.classList.add("active");
  overlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  const overlay = document.getElementById("productModal");
  overlay.classList.remove("active");
  overlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ================================================================
   KERANJANG
   ================================================================ */
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product || product.stock === 0) return;

  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });

  renderCart();
  showToast(`${product.name} ditambahkan ke keranjang`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else renderCart();
}

function getItemSubtotal(item) {
  const p = PRODUCTS.find(p => p.id === item.id);
  return p ? p.price * item.qty : 0;
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + getItemSubtotal(item), 0);
}

function renderCart() {
  const cartItemsEl  = document.getElementById("cartItems");
  const cartCountEl  = document.getElementById("cartCount");
  const cartTotalEl  = document.getElementById("cartTotal");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="cart-empty">Keranjang Anda masih kosong.<br>Yuk pilih sparepart favoritmu!</p>`;
  } else {
    cartItemsEl.innerHTML = cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return "";
      const thumbContent = product.image
        ? `<img src="${product.image}" alt="${product.name}" onerror="this.style.display='none'" />${iconSized(product.icon, 26)}`
        : iconSized(product.icon, 26);
      return `
        <div class="cart-item">
          <div class="cart-item__thumb">${thumbContent}</div>
          <div>
            <p class="cart-item__name">${product.name}</p>
            <p class="cart-item__price">${formatRupiah(product.price)}</p>
            <div class="cart-item__qty">
              <button onclick="changeQty(${product.id}, -1)" aria-label="Kurangi">−</button>
              <span>${item.qty}</span>
              <button onclick="changeQty(${product.id}, 1)" aria-label="Tambah">+</button>
            </div>
          </div>
          <button class="cart-item__remove" onclick="removeFromCart(${product.id})" aria-label="Hapus dari keranjang">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/></svg>
          </button>
        </div>`;
    }).join("");
  }

  cartTotalEl.textContent = formatRupiah(getCartTotal());
  renderCheckoutSummary();
}

function renderCheckoutSummary() {
  const checkoutItemsEl = document.getElementById("checkoutItems");
  const checkoutTotalEl = document.getElementById("checkoutTotal");

  if (cart.length === 0) {
    checkoutItemsEl.innerHTML = `<p class="order-summary__empty">Belum ada produk di keranjang.</p>`;
    document.getElementById("orderStatus").style.display = "none";
  } else {
    checkoutItemsEl.innerHTML = cart.map(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return "";
      return `<div class="order-summary__row">
        <span>${product.name} × ${item.qty}</span>
        <span>${formatRupiah(getItemSubtotal(item))}</span>
      </div>`;
    }).join("");
  }

  checkoutTotalEl.textContent = formatRupiah(getCartTotal());
}

/* ================================================================
   PANEL KERANJANG
   ================================================================ */
function openCartPanel() {
  document.getElementById("cartPanel").classList.add("active");
  document.getElementById("cartOverlay").classList.add("active");
  document.getElementById("cartPanel").setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCartPanel() {
  document.getElementById("cartPanel").classList.remove("active");
  document.getElementById("cartOverlay").classList.remove("active");
  document.getElementById("cartPanel").setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* ================================================================
   PAYMENT SYSTEM
   ================================================================ */
function initPaymentSystem() {
  const methods = document.querySelectorAll('.payment-method');
  const details = {
    bank: document.getElementById('bankDetails'),
    ewallet: document.getElementById('ewalletDetails'),
    card: document.getElementById('cardDetails'),
    cod: document.getElementById('codDetails')
  };

  methods.forEach(method => {
    method.addEventListener('click', function() {
      methods.forEach(m => m.classList.remove('active'));
      this.classList.add('active');
      
      Object.values(details).forEach(d => d.classList.remove('show'));
      
      const methodKey = this.dataset.method;
      if (details[methodKey]) {
        details[methodKey].classList.add('show');
      }
    });
  });

  // Format credit card number
  const cardInput = document.getElementById('cardNumber');
  if (cardInput) {
    cardInput.addEventListener('input', function(e) {
      let value = this.value.replace(/\D/g, '');
      if (value.length > 16) value = value.slice(0, 16);
      const formatted = value.match(/.{1,4}/g)?.join(' ') || value;
      this.value = formatted;
    });
  }

  // Format expiry
  const expiryInput = document.getElementById('cardExpiry');
  if (expiryInput) {
    expiryInput.addEventListener('input', function(e) {
      let value = this.value.replace(/\D/g, '');
      if (value.length > 4) value = value.slice(0, 4);
      if (value.length >= 2) {
        const month = parseInt(value.slice(0, 2));
        if (month > 12) value = '12' + value.slice(2);
      }
      const formatted = value.match(/.{1,2}/g)?.join('/') || value;
      this.value = formatted;
    });
  }
}

/* ================================================================
   PROSES PEMBAYARAN
   ================================================================ */
async function processPayment(formData) {
    const steps = [
      'Menghubungi sistem pembayaran...',
      'Memverifikasi data...',
      `Memproses ${formData.payment}...`,
      'Menyelesaikan transaksi...'
    ];
    
    let stepIndex = 0;
    const loadingStep = document.getElementById('loadingStep');
    const loadingOverlay = document.getElementById('loadingOverlay');
    
    loadingOverlay.classList.add('active');
    
    return new Promise((resolve, reject) => {
        function nextStep() {
            if (stepIndex < steps.length) {
                loadingStep.textContent = steps[stepIndex];
                stepIndex++;
                setTimeout(nextStep, 1200 + Math.random() * 800);
            } else {
                // Simpan order ke database
                setTimeout(async () => {
                    try {
                        // Format items untuk database
                        const orderItems = cart.map(item => {
                            const product = PRODUCTS.find(p => p.id === item.id);
                            return {
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                qty: item.qty,
                                subtotal: product.price * item.qty
                            };
                        });

                        const orderData = {
                            customer_name: formData.name,
                            customer_phone: formData.phone,
                            customer_email: formData.email,
                            customer_address: formData.address,
                            payment_method: formData.payment,
                            items: orderItems,
                            total: getCartTotal()
                        };

                        const result = await createOrder(orderData);
                        
                        loadingOverlay.classList.remove('active');
                        
                        resolve({
                            success: true,
                            orderId: result.order_id || 'CP-' + Date.now().toString().slice(-8),
                            payment: formData.payment,
                            total: getCartTotal()
                        });
                    } catch (error) {
                        loadingOverlay.classList.remove('active');
                        reject(error);
                    }
                }, 600);
            }
        }
        nextStep();
    });
}

/* ================================================================
   UPDATE ORDER STATUS
   ================================================================ */
function updateOrderStatus(step) {
  const statusEl = document.getElementById('orderStatus');
  statusEl.style.display = 'flex';
  
  const steps = statusEl.querySelectorAll('.order-status__step');
  steps.forEach((el, index) => {
    el.classList.remove('active', 'done');
    if (index < step) el.classList.add('done');
    if (index === step) el.classList.add('active');
  });
}

/* ================================================================
   TOAST
   ================================================================ */
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* ================================================================
   RENDER TESTIMONI
   ================================================================ */
function renderTestimonials() {
  const grid = document.getElementById("testimonialGrid");
  grid.innerHTML = TESTIMONIALS.map(t => {
    const initials = t.name.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
    const stars = "★".repeat(t.rating) + "☆".repeat(5 - t.rating);
    return `
      <div class="testimonial-card" data-animate="fade-up">
        <div class="testimonial-card__stars">${stars}</div>
        <p class="testimonial-card__text">"${t.text}"</p>
        <div class="testimonial-card__author">
          <div class="testimonial-card__avatar">${initials}</div>
          <div>
            <strong>${t.name}</strong>
            <span>${t.role}</span>
          </div>
        </div>
      </div>`;
  }).join("");
  observeAnimatedElements();
}

/* ================================================================
   ACCORDION FAQ
   ================================================================ */
function initAccordion() {
  document.querySelectorAll(".accordion__item").forEach(item => {
    const header = item.querySelector(".accordion__header");
    const body   = item.querySelector(".accordion__body");
    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      document.querySelectorAll(".accordion__item").forEach(other => {
        other.classList.remove("active");
        other.querySelector(".accordion__body").style.maxHeight = null;
      });
      if (!isActive) {
        item.classList.add("active");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
}

/* ================================================================
   NAVBAR & BACK TO TOP
   ================================================================ */
function initHeaderBehavior() {
  const backToTop = document.getElementById("backToTop");
  const hamburger = document.getElementById("hamburger");
  const nav       = document.getElementById("nav");

  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 400);
  });

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  hamburger.addEventListener("click", () => nav.classList.toggle("mobile-open"));

  nav.querySelectorAll(".nav__link").forEach(link =>
    link.addEventListener("click", () => nav.classList.remove("mobile-open"))
  );
}

/* ================================================================
   ANIMASI SCROLL
   ================================================================ */
function observeAnimatedElements() {
  const elements = document.querySelectorAll("[data-animate]:not(.in-view)");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => entry.target.classList.add("in-view"), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(el => observer.observe(el));
}

/* ================================================================
   FORM CHECKOUT
   ================================================================ */
function initCheckoutForm() {
  document.getElementById("checkoutForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    
    if (isProcessing) return;
    
    if (cart.length === 0) {
      showToast("⚠️ Keranjang Anda masih kosong!");
      return;
    }
    
    // Validasi form
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const email = document.getElementById("custEmail").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    
    if (!name || !phone || !email || !address) {
      showToast("⚠️ Mohon lengkapi semua data diri!");
      return;
    }
    
    // Get payment method
    const selectedMethod = document.querySelector('input[name="payment"]:checked');
    if (!selectedMethod) {
      showToast("⚠️ Pilih metode pembayaran terlebih dahulu!");
      return;
    }
    
    const payment = selectedMethod.value;
    isProcessing = true;
    
    // Disable button
    const payButton = document.getElementById('payButton');
    const payButtonText = document.getElementById('payButtonText');
    const payButtonLoading = document.getElementById('payButtonLoading');
    payButton.disabled = true;
    payButtonText.style.display = 'none';
    payButtonLoading.style.display = 'inline';
    
    try {
      // Proses pembayaran
      const result = await processPayment({
        name,
        phone,
        email,
        address,
        payment
      });
      
      if (result.success) {
        showToast(`✅ Pembayaran berhasil! Order ID: ${result.orderId}`);
        updateOrderStatus(1);
        
        // Clear cart
        cart = [];
        renderCart();
        
        // Reset form
        document.getElementById("checkoutForm").reset();
        
        // Show success alert
        alert(`✅ Pembayaran Berhasil!\n\nOrder ID: ${result.orderId}\nMetode: ${result.payment}\nTotal: ${formatRupiah(result.total)}\n\nTerima kasih telah berbelanja di CHARMINGPARTS!`);
        
        // Update status animasi
        setTimeout(() => updateOrderStatus(2), 2000);
        setTimeout(() => updateOrderStatus(3), 4000);
        setTimeout(() => updateOrderStatus(4), 6000);
      }
    } catch (error) {
      showToast("❌ Pembayaran gagal, silakan coba lagi.");
      console.error('Payment error:', error);
    } finally {
      isProcessing = false;
      payButton.disabled = false;
      payButtonText.style.display = 'inline';
      payButtonLoading.style.display = 'none';
    }
  });
}

/* ================================================================
   FORM KONTAK
   ================================================================ */
function initContactForm() {
  document.getElementById("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const nama = document.getElementById("msgName").value;
    alert(`✅ Pesan dari ${nama} berhasil dikirim! (Demo Expo)\nTim kami akan segera menghubungi Anda.`);
    document.getElementById("contactForm").reset();
  });
}

/* ================================================================
   INISIALISASI
   ================================================================ */
document.addEventListener("DOMContentLoaded", async () => {
  // Load products from API
  await loadProducts();
  
  // Render other components
  renderTestimonials();
  renderCart();
  initPaymentSystem();
  initCheckoutForm();
  initContactForm();

  // Event listeners
  document.getElementById("searchInput").addEventListener("input", e => {
    currentSearch = e.target.value;
    renderProducts();
  });

  document.getElementById("categoryFilter").addEventListener("change", e => {
    currentCategory = e.target.value;
    renderProducts();
  });

  document.getElementById("sortFilter").addEventListener("change", e => {
    currentSort = e.target.value;
    renderProducts();
  });

  document.getElementById("modalClose").addEventListener("click", closeProductModal);
  document.getElementById("productModal").addEventListener("click", e => {
    if (e.target.id === "productModal") closeProductModal();
  });

  document.getElementById("cartToggle").addEventListener("click", openCartPanel);
  document.getElementById("cartClose").addEventListener("click", closeCartPanel);
  document.getElementById("cartOverlay").addEventListener("click", closeCartPanel);
  document.getElementById("goCheckout").addEventListener("click", () => {
    closeCartPanel();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeProductModal();
      closeCartPanel();
    }
  });

  initAccordion();
  initHeaderBehavior();
  observeAnimatedElements();
});