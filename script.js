"use strict";

const products = [
  { id: "soft-cloud-cleanser", name: "Soft Cloud Cleanser", category: "Pembersih", size: "100 ml", price: 89000, skin: "Semua jenis kulit", badge: "Favorit", color: "#e6d6c3", kind: "pump", benefit: "Pembersih lembut yang membantu mengangkat kotoran harian tanpa membuat kulit terasa tertarik.", use: "Basahi wajah, keluarkan secukupnya, lalu pijat lembut. Bilas hingga bersih.", suitability: "Cocok untuk pemakaian pagi dan malam. Hindari area mata." },
  { id: "dew-drop-toner", name: "Dew Drop Toner", category: "Hidrasi", size: "120 ml", price: 105000, skin: "Normal & kering", badge: "", color: "#e8d7c9", kind: "bottle", benefit: "Toner ringan untuk memberi rasa segar dan membantu menjaga kelembapan kulit.", use: "Tuang ke telapak tangan atau kapas, tepuk perlahan setelah membersihkan wajah.", suitability: "Gunakan sesuai kebutuhan; hentikan bila kulit terasa tidak nyaman." },
  { id: "morning-glow-serum", name: "Morning Glow Serum", category: "Hidrasi", size: "30 ml", price: 149000, skin: "Kulit kusam", badge: "Best seller", color: "#e7cdb5", kind: "dropper", benefit: "Serum harian dengan tekstur ringan untuk membuat kulit terasa lebih lembap dan tampak segar.", use: "Aplikasikan 2–3 tetes ke wajah bersih sebelum pelembap.", suitability: "Mulai dari pemakaian beberapa kali seminggu untuk mengenali kecocokan kulit." },
  { id: "daily-calm-moisturizer", name: "Daily Calm Moisturizer", category: "Hidrasi", size: "50 g", price: 129000, skin: "Normal & sensitif", badge: "Favorit", color: "#dfd9c8", kind: "jar", benefit: "Pelembap bertekstur nyaman untuk membantu menjaga kelembapan dan rasa tenang pada kulit.", use: "Ratakan secukupnya pada wajah dan leher setelah serum.", suitability: "Gunakan pagi atau malam. Sesuaikan jumlah dengan kebutuhan kulit." },
  { id: "sunny-side-sunscreen", name: "Sunny Side Sunscreen", category: "Perlindungan", size: "40 ml", price: 139000, skin: "Semua jenis kulit", badge: "Pilihan harian", color: "#e8d8b8", kind: "tube", benefit: "Tabir surya untuk melengkapi rutinitas pagi dan membantu melindungi kulit dari paparan sinar matahari.", use: "Aplikasikan merata sebagai langkah terakhir rutinitas pagi. Aplikasikan ulang sesuai aktivitas.", suitability: "Gunakan secukupnya dan hindari kontak langsung dengan mata." },
  { id: "soft-reset-clay-mask", name: "Soft Reset Clay Mask", category: "Pembersih", size: "60 g", price: 99000, skin: "Kombinasi & berminyak", badge: "", color: "#d9d4c2", kind: "jar", benefit: "Masker bilas untuk momen perawatan mingguan, membantu kulit terasa bersih dan segar.", use: "Oleskan tipis pada wajah bersih, diamkan 8–10 menit, lalu bilas. Jangan tunggu sampai kering sepenuhnya.", suitability: "Gunakan 1–2 kali seminggu. Hindari kulit yang sedang iritasi." },
  { id: "petal-lip-balm", name: "Petal Lip Balm", category: "Perawatan Tubuh", size: "12 g", price: 59000, skin: "Semua jenis kulit", badge: "", color: "#edd4cc", kind: "tube", benefit: "Perawatan bibir praktis yang memberi lapisan lembap dengan rasa nyaman.", use: "Oleskan tipis pada bibir dan ulangi saat dibutuhkan.", suitability: "Untuk pemakaian sehari-hari. Hanya untuk penggunaan luar." },
  { id: "silk-touch-body-lotion", name: "Silk Touch Body Lotion", category: "Perawatan Tubuh", size: "200 ml", price: 119000, skin: "Semua jenis kulit", badge: "Baru", color: "#e5d4c4", kind: "pump", benefit: "Lotion tubuh dengan tekstur mudah diratakan untuk menjaga kulit terasa lembut dan terhidrasi.", use: "Usapkan pada kulit tubuh setelah mandi atau kapan pun kulit terasa kering.", suitability: "Gunakan pada kulit tubuh; hindari area wajah dan kulit yang terluka." },
  { id: "quiet-night-cream", name: "Quiet Night Cream", category: "Hidrasi", size: "45 g", price: 145000, skin: "Normal & kering", badge: "", color: "#d9d4d0", kind: "jar", benefit: "Krim malam untuk menemani rutinitas sebelum istirahat dengan kelembapan ekstra.", use: "Gunakan sebagai langkah terakhir rutinitas malam pada wajah dan leher.", suitability: "Cocok untuk malam hari. Uji tempel sebelum pemakaian rutin." },
  { id: "fresh-start-micellar", name: "Fresh Start Micellar", category: "Pembersih", size: "150 ml", price: 79000, skin: "Semua jenis kulit", badge: "", color: "#d7e0d9", kind: "bottle", benefit: "Pembersih berbasis air untuk membantu mengangkat sisa riasan dan kotoran ringan.", use: "Tuang pada kapas, usap lembut wajah. Bilas bila diinginkan.", suitability: "Hindari menggosok terlalu keras, terutama di area mata." },
  { id: "soft-hands-hand-cream", name: "Soft Hands Hand Cream", category: "Perawatan Tubuh", size: "50 ml", price: 69000, skin: "Semua jenis kulit", badge: "", color: "#e4cfc5", kind: "tube", benefit: "Krim tangan praktis untuk membantu menjaga tangan tetap terasa lembut di sela aktivitas.", use: "Ratakan pada tangan dan area kutikula setiap kali diperlukan.", suitability: "Untuk pemakaian luar. Simpan di tempat sejuk dan kering." },
  { id: "bare-skin-face-mist", name: "Bare Skin Face Mist", category: "Perlindungan", size: "80 ml", price: 85000, skin: "Semua jenis kulit", badge: "", color: "#d9e0dc", kind: "spray", benefit: "Kabut wajah ringan untuk sensasi segar dan nyaman sepanjang hari.", use: "Pejamkan mata, semprotkan dari jarak sekitar 20 cm.", suitability: "Tidak menggantikan tabir surya atau pelembap. Hindari menghirup semprotan." }
];

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("header-search");
const categoryButtons = [...document.querySelectorAll(".filter-button")];
const cartOverlay = document.getElementById("cart-overlay");
const productOverlay = document.getElementById("product-overlay");
const checkoutOverlay = document.getElementById("checkout-overlay");
const receiptOverlay = document.getElementById("receipt-overlay");
const FREE_SHIPPING_LIMIT = 300000;
const SERVICE_FEE = 2000;
const PROMO_CODE = "ADADEH10";
const SHOP_WHATSAPP_LOCAL = "089517607419";
const SHOP_WHATSAPP_INTERNATIONAL = SHOP_WHATSAPP_LOCAL.replace(/^0/, "62");
const COURIERS = {
  regular: { label: "Reguler", estimate: "2–4 hari", fee: 15000 },
  express: { label: "Express", estimate: "1–2 hari", fee: 25000 },
  "same-day": { label: "Same Day", estimate: "hari ini", fee: 35000 }
};
let activeCategory = "Semua";
let searchTerm = "";
let toastTimer;
let cart = loadCart();
let preferences = loadPreferences();
let orderHistory = loadOrderHistory();
let activePromo = preferences.promo === PROMO_CODE ? PROMO_CODE : "";
let activeCourier = COURIERS[preferences.courier] ? preferences.courier : "regular";

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem("adadeh-shop-cart") || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((entry) => products.some((product) => product.id === entry.id) && Number.isInteger(entry.quantity) && entry.quantity > 0)
      .map((entry) => ({ id: entry.id, quantity: Math.min(entry.quantity, 99) }));
  } catch (error) {
    console.warn("Keranjang tersimpan tidak dapat dibaca.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("adadeh-shop-cart", JSON.stringify(cart));
  } catch (error) {
    console.error("Keranjang tidak dapat disimpan ke browser.", error);
    showToast("Keranjang tidak dapat disimpan di browser ini.");
  }
}

function loadPreferences() {
  try {
    const stored = JSON.parse(localStorage.getItem("adadeh-shop-checkout-preferences") || "{}");
    return stored && typeof stored === "object" ? stored : {};
  } catch (error) {
    console.warn("Preferensi checkout tidak dapat dibaca.", error);
    return {};
  }
}

function savePreferences() {
  try {
    localStorage.setItem("adadeh-shop-checkout-preferences", JSON.stringify({
      courier: activeCourier,
      promo: activePromo
    }));
  } catch (error) {
    console.error("Preferensi checkout tidak dapat disimpan.", error);
    showToast("Preferensi promo atau kurir tidak dapat disimpan.");
  }
}

function loadOrderHistory() {
  try {
    const stored = JSON.parse(localStorage.getItem("adadeh-shop-order-history") || "[]");
    return Array.isArray(stored) ? stored.filter((order) => order && typeof order.invoice === "string").slice(0, 50) : [];
  } catch (error) {
    console.warn("Riwayat pesanan tidak dapat dibaca.", error);
    return [];
  }
}

function saveOrder(order) {
  orderHistory.unshift(order);
  orderHistory = orderHistory.slice(0, 50);
  try {
    localStorage.setItem("adadeh-shop-order-history", JSON.stringify(orderHistory));
    return true;
  } catch (error) {
    orderHistory.shift();
    console.error("Riwayat pesanan tidak dapat disimpan.", error);
    return false;
  }
}

function formatPrice(value) {
  return rupiah.format(value).replace(/\u00a0/g, " ");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function productIllustration(product) {
  const fill = product.color;
  const pale = "#fff8ef";
  let shape = "";
  if (product.kind === "pump") {
    shape = `<rect x="41" y="46" width="38" height="10" rx="3" fill="#9d7962"/><path d="M58 44V35h23v4H63v5" fill="#9d7962"/><rect x="36" y="56" width="52" height="110" rx="10" fill="${fill}"/><rect x="40" y="64" width="44" height="96" rx="8" fill="${pale}" opacity=".72"/><text x="62" y="105" text-anchor="middle" font-size="8" fill="#765844">adadeh</text><text x="62" y="119" text-anchor="middle" font-size="5" fill="#765844">${escapeHtml(product.name.split(" ")[0].toUpperCase())}</text>`;
  } else if (product.kind === "dropper") {
    shape = `<rect x="52" y="32" width="20" height="25" rx="5" fill="#856b59"/><rect x="58" y="20" width="8" height="15" rx="4" fill="#d9c8b8"/><rect x="37" y="56" width="50" height="106" rx="13" fill="${fill}"/><rect x="42" y="64" width="40" height="89" rx="10" fill="${pale}" opacity=".73"/><text x="62" y="106" text-anchor="middle" font-size="8" fill="#765844">adadeh</text><text x="62" y="119" text-anchor="middle" font-size="5" fill="#765844">GLOW SERUM</text>`;
  } else if (product.kind === "jar") {
    shape = `<rect x="35" y="57" width="54" height="17" rx="4" fill="#ad8f79"/><rect x="38" y="72" width="48" height="81" rx="11" fill="${fill}"/><rect x="42" y="79" width="40" height="65" rx="8" fill="${pale}" opacity=".74"/><text x="62" y="108" text-anchor="middle" font-size="8" fill="#765844">adadeh</text><text x="62" y="121" text-anchor="middle" font-size="5" fill="#765844">DAILY CARE</text>`;
  } else if (product.kind === "tube") {
    shape = `<path d="M42 43h40l-5 106q-15 12-30 0z" fill="${fill}"/><path d="M46 50h32l-4 93q-12 8-24 0z" fill="${pale}" opacity=".72"/><path d="M53 39h18v7H53z" fill="#9d7962"/><rect x="54" y="151" width="16" height="14" rx="3" fill="#a98670"/><text x="62" y="93" text-anchor="middle" font-size="8" fill="#765844">adadeh</text><text x="62" y="106" text-anchor="middle" font-size="5" fill="#765844">DAILY CARE</text>`;
  } else {
    shape = `<rect x="39" y="40" width="46" height="15" rx="5" fill="#9d7962"/><rect x="35" y="53" width="54" height="111" rx="12" fill="${fill}"/><rect x="40" y="61" width="44" height="95" rx="9" fill="${pale}" opacity=".7"/><text x="62" y="105" text-anchor="middle" font-size="8" fill="#765844">adadeh</text><text x="62" y="118" text-anchor="middle" font-size="5" fill="#765844">DAILY CARE</text>`;
  }
  return `<svg viewBox="0 0 124 190" role="img" aria-label="${escapeHtml(product.name)}" xmlns="http://www.w3.org/2000/svg"><ellipse cx="62" cy="169" rx="37" ry="7" fill="#654a3830"/>${shape}</svg>`;
}

function productCard(product) {
  return `<article class="product-card">
    <div class="product-visual" style="--product-bg:${product.color}" data-detail="${product.id}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHtml(product.name)}">
      ${product.badge ? `<span class="product-badge">${escapeHtml(product.badge)}</span>` : ""}
      ${productIllustration(product)}
      <button class="quick-view" type="button" data-detail="${product.id}">Lihat detail cepat</button>
    </div>
    <div class="product-info">
      <p class="product-category">${escapeHtml(product.category)}</p>
      <div class="product-title-row"><h3 class="product-title">${escapeHtml(product.name)}</h3><span class="product-size">${escapeHtml(product.size)}</span></div>
      <p class="product-skin">${escapeHtml(product.skin)}</p>
      <div class="product-buy-row"><span class="product-price">${formatPrice(product.price)}</span>
        <button class="add-button" type="button" data-add="${product.id}" aria-label="Tambah ${escapeHtml(product.name)} ke keranjang"><span>+</span> Tambah</button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const query = searchTerm.trim().toLocaleLowerCase("id");
  let visible = products.filter((product) => {
    const matchesCategory = activeCategory === "Semua" || product.category === activeCategory;
    const searchable = `${product.name} ${product.category} ${product.skin} ${product.benefit} ${product.suitability}`.toLocaleLowerCase("id");
    return matchesCategory && (!query || searchable.includes(query));
  });
  const sort = document.getElementById("sort-products").value;
  if (sort === "price-low") visible = visible.sort((a, b) => a.price - b.price);
  if (sort === "price-high") visible = visible.sort((a, b) => b.price - a.price);
  if (sort === "name") visible = visible.sort((a, b) => a.name.localeCompare(b.name, "id"));
  productGrid.innerHTML = visible.map(productCard).join("");
  document.getElementById("empty-state").hidden = visible.length > 0;
  document.getElementById("results-count").textContent = `${visible.length} produk untuk dirawat`;
}

function cartTotals() {
  const subtotal = cart.reduce((total, entry) => {
    const product = products.find((item) => item.id === entry.id);
    return total + (product ? product.price * entry.quantity : 0);
  }, 0);
  const discount = activePromo === PROMO_CODE ? Math.round(subtotal * 0.1) : 0;
  const courier = COURIERS[activeCourier];
  const shipping = subtotal === 0 || (activeCourier === "regular" && subtotal >= FREE_SHIPPING_LIMIT) ? 0 : courier.fee;
  const service = subtotal === 0 ? 0 : SERVICE_FEE;
  return { subtotal, discount, shipping, service, total: subtotal - discount + shipping + service };
}

function renderCart() {
  const totalItems = cart.reduce((total, entry) => total + entry.quantity, 0);
  const totals = cartTotals();
  document.getElementById("cart-count").textContent = totalItems > 99 ? "99+" : String(totalItems);
  document.getElementById("drawer-item-count").textContent = `(${totalItems})`;
  document.getElementById("cart-items").innerHTML = cart.map((entry) => {
    const product = products.find((item) => item.id === entry.id);
    if (!product) return "";
    return `<article class="cart-item">
      <div class="cart-thumb" style="--product-bg:${product.color}">${productIllustration(product)}</div>
      <div><h3>${escapeHtml(product.name)}</h3><p>Ukuran: ${escapeHtml(product.size)}</p><p class="cart-unit-price">${formatPrice(product.price)} / item</p><p class="cart-item-price">Subtotal: ${formatPrice(product.price * entry.quantity)}</p>
        <div class="quantity-control" aria-label="Jumlah ${escapeHtml(product.name)}">
          <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Kurangi jumlah">−</button><span>${entry.quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Tambah jumlah">+</button>
        </div>
      </div><button class="remove-item" type="button" data-remove="${product.id}" aria-label="Hapus ${escapeHtml(product.name)}">×</button>
    </article>`;
  }).join("");
  const empty = cart.length === 0;
  document.getElementById("cart-empty").hidden = !empty;
  document.getElementById("cart-items").hidden = empty;
  document.getElementById("cart-summary").hidden = empty;
  document.getElementById("cart-subtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("cart-discount").textContent = `− ${formatPrice(totals.discount)}`;
  document.getElementById("cart-shipping").textContent = totals.shipping === 0 ? (totals.subtotal ? "Gratis" : formatPrice(0)) : formatPrice(totals.shipping);
  document.getElementById("cart-service").textContent = formatPrice(totals.service);
  document.getElementById("cart-total").textContent = formatPrice(totals.total);
  document.getElementById("checkout-items").innerHTML = cart.map((entry) => {
    const product = products.find((item) => item.id === entry.id);
    return product
      ? `<div class="checkout-item"><span>${escapeHtml(product.name)} (${escapeHtml(product.size)}) × ${entry.quantity}</span><strong>${formatPrice(product.price * entry.quantity)}</strong></div>`
      : "";
  }).join("");
  document.getElementById("checkout-subtotal").textContent = formatPrice(totals.subtotal);
  document.getElementById("checkout-discount").textContent = `− ${formatPrice(totals.discount)}`;
  document.getElementById("checkout-shipping").textContent = totals.shipping === 0 ? (totals.subtotal ? "Gratis" : formatPrice(0)) : formatPrice(totals.shipping);
  document.getElementById("checkout-service").textContent = formatPrice(totals.service);
  document.getElementById("checkout-total").textContent = formatPrice(totals.total);
  document.getElementById("cart-courier").value = activeCourier;
  document.getElementById("promo-code").value = activePromo;
  document.getElementById("promo-feedback").textContent = activePromo ? "Kode ADADEH10 aktif — diskon 10%." : "";
  const hint = activeCourier === "regular" && totals.subtotal >= FREE_SHIPPING_LIMIT
    ? "Yeay, pilihan Reguler mendapat gratis ongkir."
    : activeCourier === "regular"
      ? `Tambah ${formatPrice(FREE_SHIPPING_LIMIT - totals.subtotal)} untuk gratis ongkir Reguler.`
      : `${COURIERS[activeCourier].label}: ${COURIERS[activeCourier].estimate}, ongkir ${formatPrice(COURIERS[activeCourier].fee)}.`;
  document.getElementById("shipping-hint").textContent = hint;
  const courierOption = document.querySelector(`#checkout-courier option[value="${activeCourier}"]`);
  document.getElementById("checkout-shipping-estimate").textContent = `${COURIERS[activeCourier].estimate} · ${totals.shipping === 0 ? "Gratis" : formatPrice(totals.shipping)}`;
  if (courierOption) courierOption.selected = true;
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  const existing = cart.find((entry) => entry.id === id);
  if (existing) {
    if (existing.quantity >= 99) {
      showToast("Jumlah maksimum untuk satu produk adalah 99.");
      return;
    }
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }
  saveCart();
  renderCart();
  showToast(`<strong>${escapeHtml(product.name)}</strong> masuk ke tas belanjamu.`);
}

function showToast(message) {
  const region = document.getElementById("toast-region");
  region.innerHTML = `<div class="toast">${message}</div>`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => { region.innerHTML = ""; }, 3000);
}

function openOverlay(overlay) {
  overlay.hidden = false;
  document.body.classList.add("modal-open");
  const focusable = overlay.querySelector("button, input, textarea, select, [tabindex='0']");
  if (focusable) window.setTimeout(() => focusable.focus(), 0);
}

function closeOverlay(overlay) {
  overlay.hidden = true;
  if (![productOverlay, cartOverlay, checkoutOverlay, receiptOverlay].some((item) => !item.hidden)) {
    document.body.classList.remove("modal-open");
  }
}

function openProductDetail(id) {
  const product = products.find((item) => item.id === id);
  if (!product) return;
  document.getElementById("product-modal-content").innerHTML = `<div class="product-detail">
    <div class="detail-art" style="--product-bg:${product.color}">${productIllustration(product)}</div>
    <div class="detail-copy">
      <p class="eyebrow">${escapeHtml(product.category.toUpperCase())} · ${escapeHtml(product.skin.toUpperCase())}</p>
      <h2 id="product-modal-title">${escapeHtml(product.name)}</h2><span class="detail-size">${escapeHtml(product.size)}</span>
      <strong class="detail-price">${formatPrice(product.price)}</strong>
      <h3>Yang bisa kamu rasakan</h3><p>${escapeHtml(product.benefit)}</p>
      <h3>Cara pakai</h3><p>${escapeHtml(product.use)}</p>
      <h3>Catatan kecocokan</h3><p>${escapeHtml(product.suitability)}</p>
      <button class="button button-dark" type="button" data-add="${product.id}">Tambah ke Keranjang <span>+</span></button>
    </div>
  </div>`;
  openOverlay(productOverlay);
}

function openCheckout() {
  if (cart.length === 0) return;
  closeOverlay(cartOverlay);
  const form = document.getElementById("checkout-form");
  form.reset();
  document.getElementById("checkout-error").hidden = true;
  document.getElementById("checkout-courier").value = activeCourier;
  document.getElementById("checkout-total").textContent = formatPrice(cartTotals().total);
  updatePaymentDetails();
  openOverlay(checkoutOverlay);
}

function updatePaymentDetails() {
  const method = document.querySelector('input[name="payment"]:checked').value;
  const isCod = method === "COD";
  const checkbox = document.getElementById("paid-checkbox");
  document.getElementById("paid-confirmation").hidden = isCod;
  checkbox.disabled = isCod;
  checkbox.required = !isCod;
  if (isCod) checkbox.checked = false;
  document.getElementById("sender-name-field").hidden = isCod;
  const details = {
    "Transfer Bank": "<strong>Transfer Bank (simulasi)</strong><br>BCA · 1234 567 890<br>a.n. Adadeh Shop<br><span>Informasi tujuan simulasi — jangan melakukan transfer.</span>",
    "E-Wallet": "<strong>E-Wallet (simulasi)</strong><br>DANA / OVO / GoPay · 089517607419<br>a.n. Adadeh Shop<br><span>Informasi tujuan simulasi — jangan mengirim uang.</span>",
    QRIS: "<strong>QRIS (simulasi)</strong><br>Instruksi QRIS akan dikonfirmasi toko melalui WhatsApp.<br><span>Tidak ada QR atau pembayaran sungguhan yang diproses halaman ini.</span>",
    COD: "<strong>Bayar di tempat (COD)</strong><br>Pembayaran dilakukan kepada kurir saat pesanan diterima. Tidak perlu konfirmasi sudah membayar."
  };
  document.getElementById("payment-info").innerHTML = details[method];
  document.getElementById("payment-disclaimer").textContent = isCod
    ? "COD berarti kamu belum membayar saat membuat pesanan. Pembayaran dilakukan kepada kurir saat barang diterima."
    : "Konfirmasi ini adalah pernyataan pembeli dan tidak diverifikasi otomatis. Detail rekening/metode di atas bersifat simulasi—jangan melakukan transfer.";
}

function createInvoice(now) {
  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `ADH-${date}-${now.getTime().toString(36).toUpperCase()}-${suffix}`;
}

function buildWhatsAppMessage(order) {
  const paidStatus = order.payment === "COD"
    ? "BELUM DIBAYAR — COD (dibayar saat pesanan diterima)"
    : `SUDAH DIBAYAR — ${order.payment} (dikonfirmasi oleh pembeli)`;
  const productLines = order.items.map((item, index) =>
    `${index + 1}. ${item.name} (${item.size})\n   Qty ${item.quantity} × ${formatPrice(item.unitPrice)} = ${formatPrice(item.lineTotal)}`
  );
  const address = [
    order.address,
    `Kelurahan/Desa: ${order.district}`,
    `Kecamatan: ${order.subdistrict}`,
    `${order.city}, Kode Pos ${order.postalCode}`
  ].join("\n");
  return [
    "KONFIRMASI PESANAN — ADADEH SHOP",
    `No. Invoice: ${order.invoice}`,
    `Waktu transaksi: ${order.time}`,
    "",
    `Status Pembayaran: ${paidStatus}`,
    `Metode: ${order.payment}`,
    order.senderName ? `Atas nama pengirim / catatan transfer: ${order.senderName}` : null,
    "",
    "DATA PENERIMA & ALAMAT PENGIRIMAN",
    `Nama: ${order.name}`,
    `WhatsApp pembeli: ${order.phone}`,
    order.email ? `Email: ${order.email}` : null,
    `Alamat:\n${address}`,
    `Kurir: ${order.courier.label} · Estimasi ${order.courier.estimate}`,
    "",
    "DAFTAR PRODUK",
    ...productLines,
    "",
    "RINCIAN PEMBAYARAN",
    `Subtotal produk: ${formatPrice(order.totals.subtotal)}`,
    `Diskon${order.promo ? ` (${order.promo})` : ""}: − ${formatPrice(order.totals.discount)}`,
    `Ongkos kirim: ${order.totals.shipping === 0 ? "Gratis" : formatPrice(order.totals.shipping)}`,
    `Biaya layanan: ${formatPrice(order.totals.service)}`,
    `TOTAL PEMBAYARAN: ${formatPrice(order.totals.total)}`,
    "",
    "CATATAN TAMBAHAN",
    order.note || "Tidak ada catatan.",
    "",
    `Kontak toko: ${SHOP_WHATSAPP_LOCAL}`,
    "Catatan: Status pembayaran merupakan konfirmasi pembeli dan perlu diverifikasi langsung oleh toko."
  ].filter((line) => line !== null).join("\n");
}

function submitCheckout(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const errorMessage = document.getElementById("checkout-error");
  errorMessage.hidden = true;
  if (cart.length === 0) {
    errorMessage.textContent = "Keranjangmu kosong. Tambahkan produk sebelum checkout.";
    errorMessage.hidden = false;
    return;
  }
  const phoneInput = form.elements.phone;
  const phone = phoneInput.value.replace(/[\s()-]/g, "");
  phoneInput.setCustomValidity(/^(?:\+?62|0)8\d{7,12}$/.test(phone)
    ? ""
    : "Masukkan nomor WhatsApp valid dengan format 08… atau 628… (minimal 9 digit setelah awalan).");
  if (!form.reportValidity()) {
    errorMessage.textContent = "Periksa kembali kolom yang ditandai sebelum melanjutkan.";
    errorMessage.hidden = false;
    const invalid = form.querySelector(":invalid");
    if (invalid) invalid.focus();
    return;
  }
  const formData = new FormData(form);
  const productItems = cart.map((entry) => {
    const product = products.find((item) => item.id === entry.id);
    return { id: product.id, name: product.name, size: product.size, quantity: entry.quantity, unitPrice: product.price, lineTotal: product.price * entry.quantity };
  });
  const totals = cartTotals();
  const now = new Date();
  const time = new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeStyle: "short" }).format(now);
  const payment = formData.get("payment");
  const order = {
    invoice: createInvoice(now),
    createdAt: now.toISOString(),
    time,
    name: String(formData.get("name")).trim(),
    phone,
    email: String(formData.get("email") || "").trim(),
    address: String(formData.get("address")).trim(),
    district: String(formData.get("district")).trim(),
    subdistrict: String(formData.get("subdistrict")).trim(),
    city: String(formData.get("city")).trim(),
    postalCode: String(formData.get("postalCode")).trim(),
    courier: COURIERS[formData.get("courier")],
    payment,
    paid: payment !== "COD" && formData.get("paid") === "on",
    senderName: String(formData.get("senderName") || "").trim(),
    note: String(formData.get("note") || "").trim(),
    promo: activePromo,
    items: productItems,
    totals
  };
  order.message = buildWhatsAppMessage(order);
  order.whatsappUrl = `https://wa.me/${SHOP_WHATSAPP_INTERNATIONAL}?text=${encodeURIComponent(order.message)}`;
  const saved = saveOrder(order);

  document.getElementById("receipt-number").textContent = order.invoice;
  document.getElementById("receipt-time").textContent = time;
  document.getElementById("receipt-items").innerHTML = productItems.map((item) => `<div class="receipt-item"><span>${escapeHtml(item.name)} (${escapeHtml(item.size)}) × ${item.quantity}<small>${formatPrice(item.unitPrice)} / item</small></span><strong>${formatPrice(item.lineTotal)}</strong></div>`).join("")
    + `<div class="receipt-item"><span>Subtotal produk</span><strong>${formatPrice(totals.subtotal)}</strong></div>`
    + `<div class="receipt-item"><span>Diskon voucher</span><strong>− ${formatPrice(totals.discount)}</strong></div>`
    + `<div class="receipt-item"><span>${escapeHtml(order.courier.label)} · Ongkir</span><strong>${totals.shipping ? formatPrice(totals.shipping) : "Gratis"}</strong></div>`
    + `<div class="receipt-item"><span>Biaya layanan</span><strong>${formatPrice(totals.service)}</strong></div>`;
  document.getElementById("receipt-total").textContent = formatPrice(totals.total);
  document.getElementById("receipt-payment").textContent = order.paid
    ? `Status: SUDAH DIBAYAR · ${payment}${order.senderName ? ` · Atas nama: ${order.senderName}` : ""}. Konfirmasi ini perlu diverifikasi toko.`
    : `Status: BELUM DIBAYAR · ${payment}. Pembayaran dilakukan saat barang diterima.`;
  document.getElementById("receipt-message").textContent = saved
    ? "Pesanan tersimpan di riwayat perangkat ini. Status pembayaran adalah konfirmasi yang kamu berikan dan tidak diverifikasi otomatis."
    : "WhatsApp siap dibuka, tetapi riwayat gagal disimpan di perangkat ini. Status pembayaran tidak diverifikasi otomatis.";
  document.getElementById("whatsapp-preview").value = order.message;
  const whatsappLink = document.getElementById("whatsapp-link");
  whatsappLink.href = order.whatsappUrl;
  document.getElementById("copy-feedback").textContent = "";
  cart = [];
  activePromo = "";
  saveCart();
  savePreferences();
  renderCart();
  closeOverlay(checkoutOverlay);
  openOverlay(receiptOverlay);
}

function applyPromo() {
  const input = document.getElementById("promo-code");
  const feedback = document.getElementById("promo-feedback");
  const code = input.value.trim().toUpperCase();
  if (!code) {
    activePromo = "";
    savePreferences();
    renderCart();
    feedback.textContent = "Masukkan kode promo terlebih dahulu.";
    return;
  }
  if (code !== PROMO_CODE) {
    activePromo = "";
    savePreferences();
    renderCart();
    input.value = code;
    feedback.textContent = "Kode promo tidak dikenali. Coba ADADEH10.";
    return;
  }
  activePromo = PROMO_CODE;
  feedback.textContent = "Kode ADADEH10 aktif — diskon 10%.";
  savePreferences();
  renderCart();
}

function copyWhatsAppMessage() {
  const preview = document.getElementById("whatsapp-preview");
  const feedback = document.getElementById("copy-feedback");
  const fallbackCopy = () => {
    preview.focus();
    preview.select();
    const copied = document.execCommand("copy");
    feedback.textContent = copied ? "Pesan berhasil disalin." : "Pesan tidak dapat disalin. Pilih dan salin teks secara manual.";
  };
  if (!navigator.clipboard || !navigator.clipboard.writeText) {
    fallbackCopy();
    return;
  }
  navigator.clipboard.writeText(preview.value).then(() => {
    feedback.textContent = "Pesan berhasil disalin.";
  }).catch((error) => {
    console.warn("Clipboard API tidak tersedia; mencoba cara salin alternatif.", error);
    fallbackCopy();
  });
}

function setRoutine(mode) {
  const isMorning = mode === "morning";
  const steps = isMorning
    ? [
      ["01", "Bersihkan dengan lembut", "Mulai dengan Soft Cloud Cleanser untuk menyegarkan kulit."],
      ["02", "Lembapkan sesuai kebutuhan", "Gunakan serum atau Daily Calm Moisturizer secukupnya."],
      ["03", "Jangan lewatkan perlindungan", "Akhiri dengan tabir surya sebelum beraktivitas di luar."]
    ]
    : [
      ["01", "Bersihkan hari ini", "Angkat kotoran dan sisa riasan dengan pembersih yang nyaman."],
      ["02", "Beri kelembapan", "Pilih serum atau pelembap sesuai kebutuhan kulit malam ini."],
      ["03", "Istirahat dengan tenang", "Gunakan Quiet Night Cream sebagai langkah akhir bila diperlukan."]
    ];
  document.querySelectorAll(".routine-tab").forEach((tab) => {
    const active = tab.dataset.routine === mode;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  document.getElementById("routine-steps").innerHTML = steps.map(([number, title, copy]) =>
    `<li><span class="step-number">${number}</span><div><strong>${title}</strong><p>${copy}</p></div></li>`).join("");
}

productGrid.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    event.stopPropagation();
    addToCart(addButton.dataset.add);
    return;
  }
  const detail = event.target.closest("[data-detail]");
  if (detail) openProductDetail(detail.dataset.detail);
});
productGrid.addEventListener("keydown", (event) => {
  if ((event.key === "Enter" || event.key === " ") && event.target.matches(".product-visual")) {
    event.preventDefault();
    openProductDetail(event.target.dataset.detail);
  }
});
document.getElementById("product-modal-content").addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) {
    addToCart(button.dataset.add);
    closeOverlay(productOverlay);
  }
});
document.getElementById("cart-items").addEventListener("click", (event) => {
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const entry = cart.find((item) => item.id === quantityButton.dataset.quantity);
    if (!entry) return;
    entry.quantity += Number(quantityButton.dataset.change);
    if (entry.quantity < 1) cart = cart.filter((item) => item.id !== entry.id);
    if (entry.quantity > 99) entry.quantity = 99;
    saveCart();
    renderCart();
    return;
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
});
categoryButtons.forEach((button) => button.addEventListener("click", () => {
  activeCategory = button.dataset.category;
  categoryButtons.forEach((item) => item.classList.toggle("active", item === button));
  renderProducts();
}));
searchInput.addEventListener("input", () => {
  searchTerm = searchInput.value;
  renderProducts();
});
document.getElementById("sort-products").addEventListener("change", renderProducts);
document.getElementById("clear-search").addEventListener("click", () => {
  searchTerm = "";
  activeCategory = "Semua";
  searchInput.value = "";
  categoryButtons.forEach((item) => item.classList.toggle("active", item.dataset.category === "Semua"));
  renderProducts();
});
document.querySelector("[data-best-seller]").addEventListener("click", (event) => {
  event.preventDefault();
  activeCategory = "Semua";
  searchTerm = "";
  searchInput.value = "";
  categoryButtons.forEach((item) => item.classList.toggle("active", item.dataset.category === "Semua"));
  renderProducts();
  const bestSeller = products.find((product) => product.badge === "Best seller");
  productGrid.innerHTML = [bestSeller, ...products.filter((product) => product.id !== bestSeller.id)].map(productCard).join("");
  document.getElementById("results-count").textContent = "Pilihan best seller kami";
  document.getElementById("empty-state").hidden = true;
  document.getElementById("koleksi").scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll(".routine-tab").forEach((tab) => tab.addEventListener("click", () => setRoutine(tab.dataset.routine)));
document.getElementById("open-cart").addEventListener("click", () => {
  renderCart();
  openOverlay(cartOverlay);
});
document.getElementById("cart-courier").addEventListener("change", (event) => {
  if (!COURIERS[event.target.value]) return;
  activeCourier = event.target.value;
  savePreferences();
  renderCart();
});
document.getElementById("checkout-courier").addEventListener("change", (event) => {
  if (!COURIERS[event.target.value]) return;
  activeCourier = event.target.value;
  savePreferences();
  renderCart();
});
document.getElementById("apply-promo").addEventListener("click", applyPromo);
document.getElementById("promo-code").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    applyPromo();
  }
});
document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  activePromo = "";
  saveCart();
  savePreferences();
  renderCart();
  showToast("Keranjang berhasil dikosongkan.");
});
document.getElementById("checkout-button").addEventListener("click", openCheckout);
document.getElementById("checkout-form").addEventListener("submit", submitCheckout);
document.getElementById("checkout-form").querySelectorAll('input[name="payment"]').forEach((input) =>
  input.addEventListener("change", updatePaymentDetails));
document.getElementById("checkout-form").elements.phone.addEventListener("input", (event) => {
  event.currentTarget.setCustomValidity("");
});
document.getElementById("copy-message").addEventListener("click", copyWhatsAppMessage);
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => {
  const overlay = button.closest(".overlay");
  if (overlay) closeOverlay(overlay);
}));
[productOverlay, checkoutOverlay, receiptOverlay].forEach((overlay) => overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeOverlay(overlay);
}));
document.getElementById("cart-overlay").querySelector(".overlay-dismiss").addEventListener("click", () => closeOverlay(cartOverlay));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    [receiptOverlay, checkoutOverlay, productOverlay, cartOverlay].forEach((overlay) => {
      if (!overlay.hidden) closeOverlay(overlay);
    });
  }
});
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  document.getElementById("primary-nav").classList.toggle("open", open);
});
document.querySelectorAll(".primary-nav a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  document.getElementById("primary-nav").classList.remove("open");
}));

renderProducts();
renderCart();
setRoutine("morning");
