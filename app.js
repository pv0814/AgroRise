// ============================================================
// AgroRise – Agricultural Products Rural Entrepreneurship
// Management System | app.js
// All data is stored in localStorage (persists on refresh!)
// ============================================================

// ---- Default Data ----
const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Basmati Rice', category: 'Grains', price: 85, stock: 500, unit: 'kg', emoji: '🌾', farmer: 'Ravi Kumar', status: 'Active' },
  { id: 2, name: 'Tomatoes', category: 'Vegetables', price: 25, stock: 200, unit: 'kg', emoji: '🍅', farmer: 'Sita Devi', status: 'Active' },
  { id: 3, name: 'Alphonso Mango', category: 'Fruits', price: 320, stock: 150, unit: 'kg', emoji: '🥭', farmer: 'Mohan Rao', status: 'Active' },
  { id: 4, name: 'Red Chilli', category: 'Spices', price: 180, stock: 80, unit: 'kg', emoji: '🌶️', farmer: 'Lakshmi Bai', status: 'Active' },
  { id: 5, name: 'Toor Dal', category: 'Pulses', price: 110, stock: 300, unit: 'kg', emoji: '🫘', farmer: 'Arjun Singh', status: 'Active' },
  { id: 6, name: 'Wheat', category: 'Grains', price: 28, stock: 1000, unit: 'kg', emoji: '🌿', farmer: 'Ravi Kumar', status: 'Active' },
  { id: 7, name: 'Onion', category: 'Vegetables', price: 30, stock: 400, unit: 'kg', emoji: '🧅', farmer: 'Sita Devi', status: 'Active' },
  { id: 8, name: 'Turmeric', category: 'Spices', price: 200, stock: 60, unit: 'kg', emoji: '🟡', farmer: 'Mohan Rao', status: 'Active' },
];

const DEFAULT_FARMERS = [
  { id: 1, name: 'Ravi Kumar', village: 'Nandigama', district: 'Krishna', crop: 'Rice, Wheat', area: 12, phone: '9876543210', status: 'Active' },
  { id: 2, name: 'Sita Devi', village: 'Pedavegi', district: 'West Godavari', crop: 'Vegetables', area: 6, phone: '9823456789', status: 'Active' },
  { id: 3, name: 'Mohan Rao', village: 'Rajahmundry', district: 'East Godavari', crop: 'Mango, Banana', area: 18, phone: '9812345678', status: 'Active' },
  { id: 4, name: 'Lakshmi Bai', village: 'Eluru', district: 'West Godavari', crop: 'Chilli, Spices', area: 9, phone: '9800123456', status: 'Active' },
  { id: 5, name: 'Arjun Singh', village: 'Bhimavaram', district: 'West Godavari', crop: 'Pulses', area: 7, phone: '9898765432', status: 'Active' },
  { id: 6, name: 'Priya Reddy', village: 'Vijayawada', district: 'Krishna', crop: 'Tomato, Onion', area: 4, phone: '9787654321', status: 'Inactive' },
];

const DEFAULT_ORDERS = [
  { id: 'ORD-001', farmer: 'Ravi Kumar', product: 'Basmati Rice', qty: 50, amount: 4250, date: '2024-12-10', status: 'Delivered' },
  { id: 'ORD-002', farmer: 'Sita Devi', product: 'Tomatoes', qty: 100, amount: 2500, date: '2024-12-11', status: 'Shipped' },
  { id: 'ORD-003', farmer: 'Mohan Rao', product: 'Alphonso Mango', qty: 30, amount: 9600, date: '2024-12-12', status: 'Processing' },
  { id: 'ORD-004', farmer: 'Lakshmi Bai', product: 'Red Chilli', qty: 20, amount: 3600, date: '2024-12-13', status: 'Pending' },
  { id: 'ORD-005', farmer: 'Arjun Singh', product: 'Toor Dal', qty: 80, amount: 8800, date: '2024-12-13', status: 'Processing' },
  { id: 'ORD-006', farmer: 'Ravi Kumar', product: 'Wheat', qty: 200, amount: 5600, date: '2024-12-14', status: 'Pending' },
];

const MARKET_DATA = [
  { commodity: '🌾 Basmati Rice', min: 2800, max: 3200, modal: 3000, market: 'Warangal Mandi', trend: 'up' },
  { commodity: '🌿 Wheat', min: 1900, max: 2200, modal: 2050, market: 'Nizamabad APMC', trend: 'stable' },
  { commodity: '🍅 Tomato', min: 800, max: 1400, modal: 1100, market: 'Kurnool Mandi', trend: 'down' },
  { commodity: '🧅 Onion', min: 1200, max: 1800, modal: 1500, market: 'Lasalgaon', trend: 'up' },
  { commodity: '🌶️ Red Chilli', min: 8000, max: 12000, modal: 10000, market: 'Guntur APMC', trend: 'up' },
  { commodity: '🫘 Toor Dal', min: 6500, max: 7500, modal: 7000, market: 'Akola APMC', trend: 'stable' },
  { commodity: '🥭 Mango', min: 2000, max: 4000, modal: 3000, market: 'Ratnagiri', trend: 'down' },
  { commodity: '🟡 Turmeric', min: 9000, max: 13000, modal: 11000, market: 'Nizamabad', trend: 'up' },
];

const GOVT_SCHEMES = [
  { name: 'PM-KISAN', emoji: '💰', desc: 'Pradhan Mantri Kisan Samman Nidhi provides income support of ₹6,000 per year to all farmer families across the country.', benefit: '₹6,000/year direct transfer' },
  { name: 'Fasal Bima Yojana (PMFBY)', emoji: '🛡️', desc: 'Pradhan Mantri Fasal Bima Yojana provides financial support to farmers suffering crop loss/damage due to unforeseen events.', benefit: 'Crop insurance at low premium' },
  { name: 'Kisan Credit Card (KCC)', emoji: '💳', desc: 'Provides short-term formal credit requirements to farmers for their cultivation and other needs.', benefit: 'Credit up to ₹3 lakh at 4% interest' },
  { name: 'e-NAM', emoji: '📱', desc: 'National Agriculture Market – a pan-India electronic trading portal that networks the existing APMC mandis.', benefit: 'Better price discovery online' },
  { name: 'NABARD Scheme', emoji: '🏦', desc: 'NABARD provides refinance support, credit and development support to rural entrepreneurship in agriculture.', benefit: 'Subsidised loans for rural entrepreneurs' },
  { name: 'Soil Health Card', emoji: '🌱', desc: 'Provides information about nutrient status of the soil along with recommendations on appropriate dosage of nutrients.', benefit: 'Free soil testing and advisory' },
  { name: 'PM Kisan Maandhan Yojana', emoji: '👴', desc: 'A pension scheme for small and marginal farmers providing minimum assured pension of ₹3,000/month at age 60.', benefit: '₹3,000/month pension after 60' },
  { name: 'DBT Agriculture', emoji: '🚜', desc: 'Direct Benefit Transfer for Agriculture – subsidies on fertilizers, seeds, and farm equipment directly to farmers.', benefit: 'Subsidy on seeds, fertilizers & equipment' },
];

const ADVISORIES = [
  { icon: '💧', title: 'Irrigation Tip', text: 'Use drip irrigation to save 50% water. Best time to irrigate: early morning or evening.' },
  { icon: '🌱', title: 'Soil Health', text: 'Add organic compost before sowing. Test soil pH every season for best yield.' },
  { icon: '🐛', title: 'Pest Alert', text: 'Monitor for leaf miners in tomato crop. Use neem oil spray as preventive measure.' },
  { icon: '🌡️', title: 'Weather Advisory', text: 'High temperature expected this week. Provide shade nets for vegetable crops.' },
  { icon: '🌾', title: 'Harvest Time', text: 'Paddy in Kharif season is ready for harvest. Check moisture content before cutting.' },
  { icon: '📦', title: 'Storage Tip', text: 'Ensure proper ventilation in storage. Use moisture-proof bags for pulses and grains.' },
];

// ---- localStorage helpers ----
function save(key, data) { localStorage.setItem('agro_' + key, JSON.stringify(data)); }
function load(key, def) {
  const d = localStorage.getItem('agro_' + key);
  return d ? JSON.parse(d) : def;
}

// ---- State ----
let products = load('products', DEFAULT_PRODUCTS);
let farmers = load('farmers', DEFAULT_FARMERS);
let orders = load('orders', DEFAULT_ORDERS);

function loadBuyerOrders() {
  return JSON.parse(localStorage.getItem('agro_buyer_orders') || '[]');
}

function mapBuyerOrderToAdmin(order) {
  return {
    id: order.id,
    farmer: order.buyerEmail,
    product: order.items.map(i => `${i.qty}x ${i.name}`).join(', '),
    qty: order.items.reduce((sum, item) => sum + item.qty, 0),
    amount: order.total,
    date: order.date,
    status: order.status || 'Confirmed',
    source: 'buyer'
  };
}

function getAdminOrders() {
  return [...orders, ...loadBuyerOrders().map(mapBuyerOrderToAdmin)];
}

// ---- Page Navigation ----
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelector(`[data-page="${name}"]`).classList.add('active');
  const t = name.charAt(0).toUpperCase() + name.slice(1).replace('-', ' ');
  document.getElementById('pageTitle').textContent = t;
  document.getElementById('breadcrumb').textContent = t;

  if (name === 'products') renderProducts();
  if (name === 'farmers') renderFarmers();
  if (name === 'orders') renderOrders();
  if (name === 'market') renderMarket();
  if (name === 'schemes') renderSchemes();

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ---- Dashboard ----
function renderDashboard() {
  const adminOrders = getAdminOrders();
  // Stats
  document.getElementById('totalProducts').textContent = products.length;
  document.getElementById('totalFarmers').textContent = farmers.length;
  document.getElementById('totalOrders').textContent = adminOrders.filter(o => o.status !== 'Delivered').length;
  const rev = adminOrders.reduce((s, o) => s + Number(o.amount), 0);
  document.getElementById('totalRevenue').textContent = '₹' + (rev >= 100000 ? (rev / 100000).toFixed(1) + 'L' : (rev / 1000).toFixed(0) + 'K');

  // Recent Orders
  const tbody = document.getElementById('recentOrdersTable');
  tbody.innerHTML = adminOrders.slice(-5).reverse().map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.farmer}</td>
      <td>${o.product}</td>
      <td><span class="status-badge badge-${o.status.toLowerCase()}">${o.status}</span></td>
    </tr>
  `).join('');

  // Top products bar chart
  const topProds = [...products].sort((a, b) => b.stock - a.stock).slice(0, 5);
  const max = topProds[0]?.stock || 1;
  document.getElementById('topProductsChart').innerHTML = topProds.map(p => `
    <div class="bar-row">
      <div class="bar-label">${p.emoji} ${p.name}</div>
      <div class="bar-track"><div class="bar-fill" style="width: ${(p.stock / max * 100)}%"></div></div>
      <div class="bar-val">${p.stock}kg</div>
    </div>
  `).join('');

  // Advisory
  document.getElementById('advisoryGrid').innerHTML = ADVISORIES.map(a => `
    <div class="advisory-card">
      <div class="adv-icon">${a.icon}</div>
      <div class="adv-title">${a.title}</div>
      <div class="adv-text">${a.text}</div>
    </div>
  `).join('');
}

// ---- Products ----
function renderProducts() {
  const q = document.getElementById('productSearch').value.toLowerCase();
  const cat = document.getElementById('categoryFilter').value;
  const list = products.filter(p =>
    (!q || p.name.toLowerCase().includes(q) || p.farmer.toLowerCase().includes(q)) &&
    (!cat || p.category === cat)
  );
  document.getElementById('productsGrid').innerHTML = list.length ? list.map(p => `
    <div class="product-card">
      <div class="product-emoji">${p.emoji}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-category">${p.category}</div>
      <div class="product-price">₹${p.price}/${p.unit}</div>
      <div class="product-stock">Stock: ${p.stock} ${p.unit} | by ${p.farmer}</div>
      <div class="product-actions">
        <button class="btn-sm btn-edit" onclick="editProduct(${p.id})">✏️ Edit</button>
        <button class="btn-sm btn-delete" onclick="deleteProduct(${p.id})">🗑️ Delete</button>
      </div>
    </div>
  `).join('') : '<p style="color:var(--muted);padding:20px">No products found.</p>';
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  products = products.filter(p => p.id !== id);
  save('products', products);
  renderProducts();
  renderDashboard();
  showToast('Product deleted!');
}

// ---- Farmers ----
function renderFarmers() {
  const q = (document.getElementById('farmerSearch')?.value || '').toLowerCase();
  const list = farmers.filter(f =>
    !q || f.name.toLowerCase().includes(q) || f.village.toLowerCase().includes(q) || f.district.toLowerCase().includes(q)
  );
  document.getElementById('farmersTable').innerHTML = list.length ? list.map(f => `
    <tr>
      <td><strong>${f.name}</strong></td>
      <td>${f.village}</td>
      <td>${f.district}</td>
      <td>${f.crop}</td>
      <td>${f.area}</td>
      <td>${f.phone}</td>
      <td><span class="status-badge badge-${f.status.toLowerCase()}">${f.status}</span></td>
      <td>
        <button class="btn-sm btn-edit" onclick="editFarmer(${f.id})">✏️ Edit</button>
        <button class="btn-sm btn-delete" onclick="deleteFarmer(${f.id})" style="margin-left:4px">🗑️</button>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="8" style="color:var(--muted);padding:20px">No farmers found.</td></tr>';
}

function deleteFarmer(id) {
  if (!confirm('Remove this farmer?')) return;
  farmers = farmers.filter(f => f.id !== id);
  save('farmers', farmers);
  renderFarmers();
  renderDashboard();
  showToast('Farmer removed!');
}

// ---- Orders ----
function renderOrders() {
  const st = (document.getElementById('orderStatusFilter')?.value || '');
  const list = getAdminOrders().filter(o => !st || o.status === st);
  document.getElementById('ordersTable').innerHTML = list.length ? list.map(o => `
    <tr>
      <td><strong>${o.id}</strong></td>
      <td>${o.farmer}</td>
      <td>${o.product}</td>
      <td>${o.qty} kg</td>
      <td>₹${Number(o.amount).toLocaleString('en-IN')}</td>
      <td>${o.date}</td>
      <td><span class="status-badge badge-${o.status.toLowerCase()}">${o.status}</span></td>
      <td>
        <select class="filter-select" style="padding:4px 6px;font-size:11px" onchange="updateOrderStatus('${o.id}', this.value)">
          <option value="">Update</option>
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
        </select>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="8" style="color:var(--muted);padding:20px">No orders found.</td></tr>';
}

function updateOrderStatus(id, status) {
  if (!status) return;

  let updated = false;
  orders = orders.map(o => {
    if (o.id === id) {
      updated = true;
      return { ...o, status };
    }
    return o;
  });
  if (updated) {
    save('orders', orders);
  } else {
    const buyerOrders = loadBuyerOrders().map(o => {
      if (o.id === id) {
        updated = true;
        return { ...o, status };
      }
      return o;
    });
    if (updated) {
      localStorage.setItem('agro_buyer_orders', JSON.stringify(buyerOrders));
    }
  }

  renderOrders();
  renderDashboard();
  showToast(`Order ${id} updated to ${status}!`);
}

// ---- Market ----
function renderMarket() {
  document.getElementById('marketTable').innerHTML = MARKET_DATA.map(m => `
    <tr>
      <td><strong>${m.commodity}</strong></td>
      <td>₹${m.min.toLocaleString('en-IN')}</td>
      <td>₹${m.max.toLocaleString('en-IN')}</td>
      <td><strong>₹${m.modal.toLocaleString('en-IN')}</strong></td>
      <td>${m.market}</td>
      <td class="${m.trend === 'up' ? 'trend-up' : m.trend === 'down' ? 'trend-down' : ''}">${m.trend === 'up' ? '▲ Rising' : m.trend === 'down' ? '▼ Falling' : '→ Stable'}</td>
    </tr>
  `).join('');
}

// ---- Schemes ----
function renderSchemes() {
  document.getElementById('schemesGrid').innerHTML = GOVT_SCHEMES.map(s => `
    <div class="scheme-card">
      <div class="scheme-name">${s.emoji} ${s.name}</div>
      <div class="scheme-desc">${s.desc}</div>
      <div class="scheme-benefit">✅ ${s.benefit}</div>
    </div>
  `).join('');
}

// ---- Modals ----
const MODAL_CONFIGS = {
  addProduct: {
    title: '🌿 Add New Product',
    html: () => `
      <div class="form-row">
        <div class="form-group"><label>Product Name</label><input id="f_name" placeholder="e.g. Basmati Rice" required/></div>
        <div class="form-group"><label>Emoji Icon</label><input id="f_emoji" placeholder="🌾" maxlength="2"/></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Category</label>
          <select id="f_cat">
            <option>Grains</option><option>Vegetables</option><option>Fruits</option><option>Spices</option><option>Pulses</option>
          </select>
        </div>
        <div class="form-group"><label>Unit</label>
          <select id="f_unit"><option value="kg">kg</option><option value="piece">piece</option><option value="dozen">dozen</option></select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Price (₹ per unit)</label><input type="number" id="f_price" placeholder="0"/></div>
        <div class="form-group"><label>Stock Quantity</label><input type="number" id="f_stock" placeholder="0"/></div>
      </div>
      <div class="form-group"><label>Farmer Name</label><input id="f_farmer" placeholder="Farmer's name"/></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">Cancel</button>
        <button class="btn-primary" onclick="saveProduct()">Save Product</button>
      </div>
    `
  },
  addFarmer: {
    title: '👨‍🌾 Add New Farmer',
    html: () => `
      <div class="form-row">
        <div class="form-group"><label>Full Name</label><input id="ff_name" placeholder="Farmer name"/></div>
        <div class="form-group"><label>Phone Number</label><input id="ff_phone" placeholder="10 digit number"/></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Village</label><input id="ff_village" placeholder="Village"/></div>
        <div class="form-group"><label>District</label><input id="ff_district" placeholder="District"/></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Main Crops</label><input id="ff_crop" placeholder="e.g. Rice, Wheat"/></div>
        <div class="form-group"><label>Land Area (acres)</label><input type="number" id="ff_area" placeholder="0"/></div>
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">Cancel</button>
        <button class="btn-primary" onclick="saveFarmer()">Add Farmer</button>
      </div>
    `
  },
  addOrder: {
    title: '📦 Create New Order',
    html: () => `
      <div class="form-row">
        <div class="form-group"><label>Farmer Name</label>
          <select id="fo_farmer">
            ${farmers.map(f => `<option>${f.name}</option>`).join('')}
          </select>
        </div>
        <div class="form-group"><label>Product</label>
          <select id="fo_product">
            ${products.map(p => `<option value="${p.name}" data-price="${p.price}">${p.name}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Quantity (kg)</label><input type="number" id="fo_qty" placeholder="0" oninput="calcAmount()"/></div>
        <div class="form-group"><label>Amount (₹)</label><input type="number" id="fo_amt" placeholder="Auto-calculated" readonly/></div>
      </div>
      <div class="form-group"><label>Order Date</label><input type="date" id="fo_date" value="${new Date().toISOString().split('T')[0]}"/></div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="closeModal()">Cancel</button>
        <button class="btn-primary" onclick="saveOrder()">Place Order</button>
      </div>
    `
  }
};

function openModal(type) {
  const cfg = MODAL_CONFIGS[type];
  document.getElementById('modalTitle').textContent = cfg.title;
  document.getElementById('modalBody').innerHTML = cfg.html();
  document.getElementById('modal').classList.add('open');
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('modal') || e.type === 'click') {
    document.getElementById('modal').classList.remove('open');
  }
}

function calcAmount() {
  const qty = parseFloat(document.getElementById('fo_qty')?.value) || 0;
  const sel = document.getElementById('fo_product');
  const price = parseFloat(sel?.options[sel.selectedIndex]?.dataset.price) || 0;
  const amtEl = document.getElementById('fo_amt');
  if (amtEl) amtEl.value = (qty * price).toFixed(0);
}

// ---- Save Functions ----
function saveProduct() {
  const name = document.getElementById('f_name').value.trim();
  if (!name) { alert('Please enter product name'); return; }
  const newP = {
    id: Date.now(),
    name,
    emoji: document.getElementById('f_emoji').value || '🌿',
    category: document.getElementById('f_cat').value,
    unit: document.getElementById('f_unit').value,
    price: parseFloat(document.getElementById('f_price').value) || 0,
    stock: parseInt(document.getElementById('f_stock').value) || 0,
    farmer: document.getElementById('f_farmer').value || 'Unknown',
    status: 'Active'
  };
  products.push(newP);
  save('products', products);
  closeModal();
  renderProducts();
  renderDashboard();
  showToast('Product added successfully!');
}

function toggleProductForm() {
  const panel = document.getElementById('productFormPanel');
  if (!panel) return;
  panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
}

function clearProductForm() {
  ['p_name', 'p_emoji', 'p_category', 'p_unit', 'p_price', 'p_stock', 'p_farmer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('p_category').value = 'Grains';
  document.getElementById('p_unit').value = 'kg';
}

function saveProductFromPage() {
  const name = document.getElementById('p_name').value.trim();
  if (!name) { alert('Please enter product name'); return; }
  const newP = {
    id: Date.now(),
    name,
    emoji: document.getElementById('p_emoji').value || '🌿',
    category: document.getElementById('p_category').value,
    unit: document.getElementById('p_unit').value,
    price: parseFloat(document.getElementById('p_price').value) || 0,
    stock: parseInt(document.getElementById('p_stock').value) || 0,
    farmer: document.getElementById('p_farmer').value || 'Unknown',
    status: 'Active'
  };
  products.push(newP);
  save('products', products);
  clearProductForm();
  toggleProductForm();
  renderProducts();
  renderDashboard();
  showToast('Product added successfully!');
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  document.getElementById('modalTitle').textContent = '✏️ Edit Product';
  document.getElementById('modalBody').innerHTML = `
    <div class="form-group"><label>Product Name</label><input id="e_name" value="${p.name}"/></div>
    <div class="form-row">
      <div class="form-group"><label>Price (₹)</label><input type="number" id="e_price" value="${p.price}"/></div>
      <div class="form-group"><label>Stock (kg)</label><input type="number" id="e_stock" value="${p.stock}"/></div>
    </div>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="closeModal()">Cancel</button>
      <button class="btn-primary" onclick="updateProduct(${id})">Update</button>
    </div>
  `;
  document.getElementById('modal').classList.add('open');
}

function updateProduct(id) {
  products = products.map(p => p.id === id ? {
    ...p,
    name: document.getElementById('e_name').value || p.name,
    price: parseFloat(document.getElementById('e_price').value) || p.price,
    stock: parseInt(document.getElementById('e_stock').value) || p.stock,
  } : p);
  save('products', products);
  closeModal();
  renderProducts();
  renderDashboard();
  showToast('Product updated!');
}

function saveFarmer() {
  const name = document.getElementById('ff_name').value.trim();
  if (!name) { alert('Please enter farmer name'); return; }
  const newF = {
    id: Date.now(),
    name,
    phone: document.getElementById('ff_phone').value || '--',
    village: document.getElementById('ff_village').value || '--',
    district: document.getElementById('ff_district').value || '--',
    crop: document.getElementById('ff_crop').value || '--',
    area: parseFloat(document.getElementById('ff_area').value) || 0,
    status: 'Active'
  };
  farmers.push(newF);
  save('farmers', farmers);
  closeModal();
  renderFarmers();
  renderDashboard();
  showToast('Farmer added!');
}

function editFarmer(id) {
  const f = farmers.find(x => x.id === id);
  if (!f) return;
  document.getElementById('modalTitle').textContent = '✏️ Edit Farmer';
  document.getElementById('modalBody').innerHTML = `
    <div class="form-group"><label>Full Name</label><input id="ef_name" value="${f.name}"/></div>
    <div class="form-row">
      <div class="form-group"><label>Phone</label><input id="ef_phone" value="${f.phone}"/></div>
      <div class="form-group"><label>Status</label>
        <select id="ef_status">
          <option ${f.status === 'Active' ? 'selected' : ''}>Active</option>
          <option ${f.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
        </select>
      </div>
    </div>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="closeModal()">Cancel</button>
      <button class="btn-primary" onclick="updateFarmer(${id})">Update</button>
    </div>
  `;
  document.getElementById('modal').classList.add('open');
}

function updateFarmer(id) {
  farmers = farmers.map(f => f.id === id ? {
    ...f,
    name: document.getElementById('ef_name').value || f.name,
    phone: document.getElementById('ef_phone').value || f.phone,
    status: document.getElementById('ef_status').value,
  } : f);
  save('farmers', farmers);
  closeModal();
  renderFarmers();
  renderDashboard();
  showToast('Farmer updated!');
}

function saveOrder() {
  const farmer = document.getElementById('fo_farmer').value;
  const product = document.getElementById('fo_product').value;
  const qty = parseInt(document.getElementById('fo_qty').value) || 0;
  const amount = parseFloat(document.getElementById('fo_amt').value) || 0;
  const date = document.getElementById('fo_date').value;
  if (!qty) { alert('Please enter quantity'); return; }
  const newO = {
    id: 'ORD-' + String(orders.length + 1).padStart(3, '0'),
    farmer, product, qty, amount, date, status: 'Pending'
  };
  orders.push(newO);
  save('orders', orders);
  closeModal();
  renderOrders();
  renderDashboard();
  showToast('Order placed successfully!');
}

// ---- Toast ----
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = '✅ ' + msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

// ---- Init ----
renderDashboard();
