let currentSeller = loadCurrentSeller();
let productToEdit = null;
let sellerProducts = loadSellerProducts();
let sellerOrders = loadSellerOrders();

if (!currentSeller) {
  window.location = 'seller-login.html';
}

function loadCurrentSeller() {
  const saved = localStorage.getItem('agro_seller_current');
  return saved ? JSON.parse(saved) : null;
}

function loadSellerUsers() {
  const saved = localStorage.getItem('agro_seller_users');
  return saved ? JSON.parse(saved) : [];
}

function loadSellerProducts() {
  const saved = localStorage.getItem('agro_seller_products');
  return saved ? JSON.parse(saved) : [];
}

function loadSellerOrders() {
  const saved = localStorage.getItem('agro_seller_orders');
  return saved ? JSON.parse(saved) : [];
}

function saveSellerProducts() {
  localStorage.setItem('agro_seller_products', JSON.stringify(sellerProducts));
}

function saveSellerOrders() {
  localStorage.setItem('agro_seller_orders', JSON.stringify(sellerOrders));
}

function saveCurrentSeller(user) {
  localStorage.setItem('agro_seller_current', JSON.stringify(user));
  currentSeller = user;
}

function renderSellerProfile() {
  const initials = currentSeller.shopName?.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();
  const avatar = document.querySelector('.sidebar-footer .user-avatar');
  const nameEl = document.getElementById('sellerName');
  if (avatar) avatar.textContent = initials || 'SL';
  if (nameEl) nameEl.textContent = currentSeller.shopName || 'Seller';

  const profile = document.getElementById('sellerProfileContent');
  profile.innerHTML = `
    <div class="form-group"><label>Shop Name</label><input id="editShopName" value="${currentSeller.shopName || ''}" /></div>
    <div class="form-group"><label>Owner</label><input id="editOwnerName" value="${currentSeller.ownerName || ''}" /></div>
    <div class="form-group"><label>Email</label><input id="editSellerEmail" value="${currentSeller.email || ''}" readonly style="background:#f5f5f5;cursor:not-allowed;" /></div>
    <div class="form-row">
      <div class="form-group"><label>Phone</label><input id="editSellerPhone" value="${currentSeller.phone || ''}" /></div>
      <div class="form-group"><label>Location</label><input id="editSellerLocation" value="${currentSeller.location || ''}" /></div>
    </div>
    <div class="form-group"><label>Category</label><input id="editSellerCategory" value="${currentSeller.category || ''}" /></div>
    <div class="modal-actions" style="margin-top:16px;">
      <button class="btn-cancel" onclick="showPage('products')">Back</button>
      <button class="btn-primary" onclick="saveSellerProfile()">Save Profile</button>
    </div>
  `;
}

function saveSellerProfile() {
  currentSeller.shopName = document.getElementById('editShopName').value.trim();
  currentSeller.ownerName = document.getElementById('editOwnerName').value.trim();
  currentSeller.phone = document.getElementById('editSellerPhone').value.trim();
  currentSeller.location = document.getElementById('editSellerLocation').value.trim();
  currentSeller.category = document.getElementById('editSellerCategory').value.trim();
  saveCurrentSeller(currentSeller);
  const users = loadSellerUsers().map(u => u.email === currentSeller.email ? currentSeller : u);
  localStorage.setItem('agro_seller_users', JSON.stringify(users));
  showToast('Seller profile updated successfully.');
  showPage('profile');
}

function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  document.getElementById('pageTitle').textContent = page.charAt(0).toUpperCase() + page.slice(1);
  document.getElementById('breadcrumb').textContent = page.charAt(0).toUpperCase() + page.slice(1);

  if (page === 'products') renderProducts();
  if (page === 'orders') renderOrders();
  if (page === 'profile') renderSellerProfile();
  document.getElementById('sidebar').classList.remove('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function toggleProductForm() {
  const panel = document.getElementById('productPanel');
  panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
  if (panel.style.display === 'block') {
    populateProductForm();
  } else {
    productToEdit = null;
    clearProductForm();
  }
}

function populateProductForm(product = null) {
  if (!product) {
    clearProductForm();
    return;
  }
  productToEdit = product.id;
  document.getElementById('productName').value = product.name;
  document.getElementById('productCategory').value = product.category;
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productStock').value = product.stock;
  document.getElementById('productUnit').value = product.unit;
  document.getElementById('productImage').value = product.image || '';
  document.getElementById('productDescription').value = product.description || '';
}

function clearProductForm() {
  productToEdit = null;
  document.getElementById('productName').value = '';
  document.getElementById('productCategory').value = '';
  document.getElementById('productPrice').value = '';
  document.getElementById('productStock').value = '';
  document.getElementById('productUnit').value = '';
  document.getElementById('productImage').value = '';
  document.getElementById('productDescription').value = '';
}

function renderProducts() {
  const query = document.getElementById('sellerSearch').value.toLowerCase();
  const list = sellerProducts.filter(p =>
    p.sellerId === currentSeller.id &&
    (!query || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query) || p.description.toLowerCase().includes(query))
  );
  const grid = document.getElementById('sellerProductsGrid');
  if (!list.length) {
    grid.innerHTML = '<p style="color:var(--muted);padding:20px">No seller products found. Upload your first product.</p>';
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="product-card">
      <div class="product-emoji">${p.image ? '<img src="'+p.image+'" alt="'+p.name+'" style="width:100%;border-radius:12px;height:110px;object-fit:cover;" />' : p.name.charAt(0).toUpperCase()}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-category">${p.category} · ${p.unit}</div>
      <div class="product-price">₹${p.price}</div>
      <div class="product-stock">Stock: ${p.stock}</div>
      <div class="product-description">${p.description || 'No description added.'}</div>
      <div class="product-actions">
        <button class="btn-sm btn-edit" onclick="editSellerProduct(${p.id})">Edit</button>
        <button class="btn-sm btn-delete" onclick="deleteSellerProduct(${p.id})">Delete</button>
      </div>
    </div>
  `).join('');
}

function saveProduct() {
  const name = document.getElementById('productName').value.trim();
  const category = document.getElementById('productCategory').value.trim();
  const price = Number(document.getElementById('productPrice').value);
  const stock = Number(document.getElementById('productStock').value);
  const unit = document.getElementById('productUnit').value.trim();
  const image = document.getElementById('productImage').value.trim();
  const description = document.getElementById('productDescription').value.trim();

  if (!name || !category || !price || !stock || !unit) {
    alert('Please fill in all required product fields.');
    return;
  }

  if (productToEdit) {
    sellerProducts = sellerProducts.map(p => p.id === productToEdit ? { ...p, name, category, price, stock, unit, image, description } : p);
    showToast('Product updated successfully.');
  } else {
    sellerProducts.push({
      id: Date.now(),
      name,
      category,
      price,
      stock,
      unit,
      image,
      description,
      sellerId: currentSeller.id,
      sellerEmail: currentSeller.email,
      shopName: currentSeller.shopName,
      createdAt: new Date().toISOString(),
      status: 'Active'
    });
    showToast('Product uploaded successfully.');
  }

  saveSellerProducts();
  renderProducts();
  toggleProductForm();
}

function editSellerProduct(id) {
  const product = sellerProducts.find(p => p.id === id);
  if (!product) return;
  populateProductForm(product);
  document.getElementById('productPanel').style.display = 'block';
}

function deleteSellerProduct(id) {
  if (!confirm('Delete this product?')) return;
  sellerProducts = sellerProducts.filter(p => p.id !== id);
  saveSellerProducts();
  renderProducts();
  showToast('Product deleted.');
}

function renderOrders() {
  const orders = sellerOrders.filter(o => o.sellerId === currentSeller.id);
  const table = document.getElementById('sellerOrdersTable');
  if (!orders.length) {
    table.innerHTML = '<p style="color:var(--muted);padding:18px;">No orders received yet. Your products will start appearing here once buyers place orders.</p>';
    return;
  }
  table.innerHTML = `
    <table class="data-table full-table">
      <thead>
        <tr><th>Order</th><th>Buyer</th><th>Product</th><th>Qty</th><th>Total</th><th>Payment</th><th>Date</th><th>Status</th><th>Update</th></tr>
      </thead>
      <tbody>
        ${orders.map(o => `
          <tr>
            <td><strong>${o.orderId}</strong></td>
            <td>${o.buyerEmail}</td>
            <td>${o.item.name}</td>
            <td>${o.item.qty}</td>
            <td>₹${o.total}</td>
            <td>${o.paymentMode}</td>
            <td>${o.date}</td>
            <td><span class="status-badge badge-${o.status.toLowerCase()}">${o.status}</span></td>
            <td><select class="filter-select" onchange="updateSellerOrderStatus('${o.id}', this.value)">
              <option value="">Update</option>
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
            </select></td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
}

function updateSellerOrderStatus(id, status) {
  if (!status) return;
  sellerOrders = sellerOrders.map(o => o.id === id ? { ...o, status } : o);
  saveSellerOrders();
  renderOrders();
  showToast(`Order ${id} status changed to ${status}.`);
}

function logoutSeller() {
  localStorage.removeItem('agro_seller_current');
  window.location = 'seller-login.html';
}

function showToast(message) {
  let t = document.getElementById('sellerToast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'sellerToast';
    t.style.cssText = 'position:fixed;bottom:20px;right:20px;padding:14px 18px;background:var(--green);color:white;border-radius:14px;box-shadow:0 14px 30px rgba(0,0,0,0.18);z-index:9999;font-weight:600;';
    document.body.appendChild(t);
  }
  t.textContent = message;
  t.style.opacity = '1';
  setTimeout(() => t.style.opacity = '0', 2800);
}

renderSellerProfile();
renderProducts();
renderOrders();
