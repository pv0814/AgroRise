const PRODUCTS = [
  { id: 1, name: 'Basmati Rice', category: 'Grains', price: 85, stock: 500, unit: 'kg', emoji: '🌾', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' },
  { id: 2, name: 'Tomatoes', category: 'Vegetables', price: 25, stock: 200, unit: 'kg', emoji: '🍅', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' },
  { id: 3, name: 'Alphonso Mango', category: 'Fruits', price: 320, stock: 150, unit: 'kg', emoji: '🥭', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' },
  { id: 4, name: 'Red Chilli', category: 'Spices', price: 180, stock: 80, unit: 'kg', emoji: '🌶️', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' },
  { id: 5, name: 'Toor Dal', category: 'Pulses', price: 110, stock: 300, unit: 'kg', emoji: '🫘', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' },
  { id: 6, name: 'Wheat', category: 'Grains', price: 28, stock: 1000, unit: 'kg', emoji: '🌿', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' },
  { id: 7, name: 'Onion', category: 'Vegetables', price: 30, stock: 400, unit: 'kg', emoji: '🧅', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' },
  { id: 8, name: 'Turmeric', category: 'Spices', price: 200, stock: 60, unit: 'kg', emoji: '🟡', sellerId: 0, sellerEmail: 'market@agro.com', sellerName: 'AgroRise Market' }
];

let cart = loadCart();
let currentBuyer = loadCurrentBuyer();

function loadCart() {
  const saved = localStorage.getItem('agro_buyer_cart');
  return saved ? JSON.parse(saved) : [];
}

function loadCurrentBuyer() {
  const saved = localStorage.getItem('agro_buyer_current');
  return saved ? JSON.parse(saved) : null;
}

function loadSellerProducts() {
  const saved = localStorage.getItem('agro_seller_products');
  return saved ? JSON.parse(saved) : [];
}

function getAllProducts() {
  return [...PRODUCTS, ...loadSellerProducts()];
}

function saveCurrentBuyer(user) {
  localStorage.setItem('agro_buyer_current', JSON.stringify(user));
  currentBuyer = user;
}

function saveCart() {
  localStorage.setItem('agro_buyer_cart', JSON.stringify(cart));
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function renderBuyerProfile() {
  const name = currentBuyer?.name || 'Buyer';
  const initials = name.split(' ').map(w => w[0] || '').slice(0, 2).join('').toUpperCase();
  const avatar = document.querySelector('.sidebar-footer .user-avatar');
  const userNameEl = document.querySelector('.sidebar-footer .user-name');
  if (avatar) avatar.textContent = initials || 'BY';
  if (userNameEl) userNameEl.textContent = name;
}

function showPage(page) {
  document.getElementById('buyerAppPanel').classList.remove('open');
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelector(`[data-page="${page}"]`).classList.add('active');
  document.getElementById('pageTitle').textContent = page.charAt(0).toUpperCase() + page.slice(1);
  document.getElementById('breadcrumb').textContent = page.charAt(0).toUpperCase() + page.slice(1);

  if (page === 'products') renderProducts();
  if (page === 'cart') renderCart();
  if (page === 'checkout') renderCheckout();
}

function renderProducts() {
  const query = document.getElementById('productSearch').value.toLowerCase();
  const filtered = getAllProducts().filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query) ||
    (p.sellerName || '').toLowerCase().includes(query)
  );
  const grid = document.getElementById('productsGrid');
  if (!filtered.length) {
    grid.innerHTML = '<p style="color:var(--muted);padding:20px">No matching products found.</p>';
    return;
  }
  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="product-emoji">${p.emoji || p.name.charAt(0)}</div>
      <div class="product-name">${p.name}</div>
      <div class="product-category">${p.category} · ${p.sellerName || 'AgroRise Market'}</div>
      <div class="product-price">₹${p.price}/${p.unit}</div>
      <div class="product-stock">Stock: ${p.stock} ${p.unit}</div>
      <div class="product-actions">
        <button class="btn-primary" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');
}

function renderCartCount() {
  document.getElementById('cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

function addToCart(id) {
  const product = getAllProducts().find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  renderCartCount();
  showToast(`Added ${product.name} to cart.`);
}

function renderCart() {
  const container = document.getElementById('cartContent');
  if (!cart.length) {
    container.innerHTML = '<p style="color:var(--muted);padding:18px;">Your cart is empty. Add products from the Products page.</p>';
    return;
  }
  const rows = cart.map(item => `
    <tr>
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>₹${item.price}</td>
      <td>
        <button class="btn-sm btn-cancel" onclick="changeQty(${item.id}, -1)">-</button>
        <span style="margin:0 8px;">${item.qty}</span>
        <button class="btn-sm btn-primary" onclick="changeQty(${item.id}, 1)">+</button>
      </td>
      <td>₹${item.price * item.qty}</td>
      <td><button class="btn-sm btn-delete" onclick="removeCart(${item.id})">Remove</button></td>
    </tr>
  `).join('');
  container.innerHTML = `
    <table class="data-table full-table">
      <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Action</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div style="margin-top:18px;text-align:right;font-weight:700;">Total: ₹${getCartTotal()}</div>
  `;
}

function changeQty(id, delta) {
  cart = cart.map(item => item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item);
  cart = cart.filter(item => item.qty > 0);
  saveCart();
  renderCart();
  renderCartCount();
}

function removeCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCart();
  renderCartCount();
  showToast('Removed item from cart.');
}

function renderCheckout() {
  const container = document.getElementById('checkoutContent');
  if (!cart.length) {
    container.innerHTML = '<p style="color:var(--muted);padding:18px;">Your cart is empty. Add products before checkout.</p>';
    return;
  }
  
  // Initialize hidden input for payment mode
  if (!document.getElementById('checkoutPaymentMode')) {
    const input = document.createElement('input');
    input.id = 'checkoutPaymentMode';
    input.type = 'hidden';
    input.value = 'Credit Card';
    document.body.appendChild(input);
  }
  const total = getCartTotal();
  container.innerHTML = `
    <div class="form-group"><label>Order Summary</label><textarea readonly style="min-height:140px;border-radius:12px;padding:12px;border:1px solid var(--border);width:100%;font-family:inherit;resize:none;">${cart.map(item => `${item.qty} x ${item.name} @ ₹${item.price} = ₹${item.price * item.qty}`).join('\n')}</textarea></div>
    <div class="form-row">
      <div class="form-group"><label>Name</label><input id="checkoutName" placeholder="Buyer name" /></div>
      <div class="form-group"><label>Phone</label><input id="checkoutPhone" placeholder="10-digit phone" /></div>
    </div>
    <div class="form-group"><label>Address</label><textarea id="checkoutAddress" placeholder="Delivery address" style="min-height:100px;border-radius:12px;padding:12px;border:1px solid var(--border);width:100%;font-family:inherit;resize:vertical;"></textarea></div>
    <div id="paymentMethodSection"></div>
    <div style="margin-top:16px;font-weight:700;">Total Payable: ₹${total}</div>
    <div class="modal-actions">
      <button class="btn-cancel" onclick="showPage('cart')">Back to Cart</button>
      <button class="btn-primary" onclick="placeOrder()">Place Order</button>
    </div>
  `;
  renderPaymentMethods();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function renderPaymentMethods() {
  const section = document.getElementById('paymentMethodSection');
  section.innerHTML = `
    <div class="form-group">
      <label>Payment Method</label>
      <div style="display:grid;gap:10px;">
        <button class="payment-btn" onclick="showPaymentForm('Credit Card')" style="padding:12px;border:2px solid #e2efde;border-radius:8px;background:#fff;cursor:pointer;text-align:left;font-weight:500;">💳 Credit Card</button>
        <button class="payment-btn" onclick="showPaymentForm('Debit Card')" style="padding:12px;border:2px solid #e2efde;border-radius:8px;background:#fff;cursor:pointer;text-align:left;font-weight:500;">💳 Debit Card</button>
        <button class="payment-btn" onclick="showPaymentForm('UPI')" style="padding:12px;border:2px solid #e2efde;border-radius:8px;background:#fff;cursor:pointer;text-align:left;font-weight:500;">📱 UPI Payment</button>
        <button class="payment-btn" onclick="showPaymentForm('Cash on Delivery')" style="padding:12px;border:2px solid #e2efde;border-radius:8px;background:#fff;cursor:pointer;text-align:left;font-weight:500;">💵 Cash on Delivery</button>
      </div>
    </div>
    <div id="paymentDetailsForm"></div>
  `;
}

function showPaymentForm(method) {
  const form = document.getElementById('paymentDetailsForm');
  document.querySelectorAll('.payment-btn').forEach(btn => btn.style.borderColor = '#e2efde');
  event.target.closest('button').style.borderColor = 'var(--green)';
  
  if (method === 'Credit Card') {
    form.innerHTML = `
      <div class="form-group" style="margin-top:16px;padding:16px;border:1px solid var(--border);border-radius:8px;background:#f8fbf5;">
        <div class="form-group">
          <label>Card Number</label>
          <input id="cardNumber" type="text" placeholder="1234 5678 9012 3456" maxlength="16" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Expiry (MM/YY)</label>
            <input id="cardExpiry" type="text" placeholder="MM/YY" maxlength="5" />
          </div>
          <div class="form-group">
            <label>CVV</label>
            <input id="cardCVV" type="text" placeholder="123" maxlength="3" />
          </div>
        </div>
        <div class="form-group">
          <label>PIN</label>
          <input id="cardPIN" type="password" placeholder="Enter 4-digit PIN" maxlength="4" />
        </div>
      </div>
    `;
    document.getElementById('checkoutPaymentMode').value = 'Credit Card';
  } else if (method === 'Debit Card') {
    form.innerHTML = `
      <div class="form-group" style="margin-top:16px;padding:16px;border:1px solid var(--border);border-radius:8px;background:#f8fbf5;">
        <div class="form-group">
          <label>Card Number</label>
          <input id="cardNumber" type="text" placeholder="1234 5678 9012 3456" maxlength="16" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Expiry (MM/YY)</label>
            <input id="cardExpiry" type="text" placeholder="MM/YY" maxlength="5" />
          </div>
          <div class="form-group">
            <label>CVV</label>
            <input id="cardCVV" type="text" placeholder="123" maxlength="3" />
          </div>
        </div>
        <div class="form-group">
          <label>PIN</label>
          <input id="cardPIN" type="password" placeholder="Enter 4-digit PIN" maxlength="4" />
        </div>
      </div>
    `;
    document.getElementById('checkoutPaymentMode').value = 'Debit Card';
  } else if (method === 'UPI') {
    form.innerHTML = `
      <div class="form-group" style="margin-top:16px;padding:16px;border:1px solid var(--border);border-radius:8px;background:#f8fbf5;">
        <div class="form-group">
          <label>UPI ID</label>
          <input id="upiId" type="text" placeholder="yourname@bankname" />
        </div>
        <button class="btn-primary" onclick="generateQRCode()" style="width:100%;margin-top:10px;">Generate QR Code</button>
        <div id="qrCodeContainer" style="text-align:center;margin-top:12px;"></div>
      </div>
    `;
    document.getElementById('checkoutPaymentMode').value = 'UPI';
  } else if (method === 'Cash on Delivery') {
    form.innerHTML = `
      <div class="form-group" style="margin-top:16px;padding:16px;border:1px solid var(--border);border-radius:8px;background:#f8fbf5;">
        <p style="color:#2d6a4f;font-weight:500;">✓ You will pay ₹${getCartTotal()} at the time of delivery</p>
      </div>
    `;
    document.getElementById('checkoutPaymentMode').value = 'Cash on Delivery';
  }
}

function generateQRCode() {
  const upiId = document.getElementById('upiId').value.trim();
  if (!upiId) {
    alert('Please enter UPI ID first');
    return;
  }
  const container = document.getElementById('qrCodeContainer');
  container.innerHTML = '';
  new QRCode(container, {
    text: upiId,
    width: 150,
    height: 150
  });
}

function placeOrder() {
  const name = document.getElementById('checkoutName').value.trim();
  const phone = document.getElementById('checkoutPhone').value.trim();
  const address = document.getElementById('checkoutAddress').value.trim();
  const paymentMode = document.getElementById('checkoutPaymentMode').value;

  if (!name) {
    alert('Please enter your name.');
    return;
  }
  if (!phone || !/^\d{10}$/.test(phone)) {
    alert('Please enter a valid 10-digit phone number.');
    return;
  }
  if (!address) {
    alert('Please enter your address.');
    return;
  }
  if (!paymentMode) {
    alert('Please select a payment method.');
    return;
  }

  // Validate payment details based on method
  if (paymentMode === 'Credit Card' || paymentMode === 'Debit Card') {
    const cardNumber = document.getElementById('cardNumber')?.value.trim();
    const cardPIN = document.getElementById('cardPIN')?.value.trim();
    if (!cardNumber || cardNumber.length < 16) {
      alert('Please enter a valid card number.');
      return;
    }
    if (!cardPIN || cardPIN.length !== 4) {
      alert('Please enter a valid 4-digit PIN.');
      return;
    }
  } else if (paymentMode === 'UPI') {
    const upiId = document.getElementById('upiId')?.value.trim();
    if (!upiId) {
      alert('Please enter UPI ID.');
      return;
    }
  }

  const total = getCartTotal();
  
  // Save address to buyer profile
  currentBuyer.address = address;
  currentBuyer.phone = phone;
  saveCurrentBuyer(currentBuyer);
  
  // Prepare payment details
  let paymentDetails = { method: paymentMode };
  if (paymentMode === 'Credit Card' || paymentMode === 'Debit Card') {
    paymentDetails = {
      method: paymentMode,
      cardNumber: document.getElementById('cardNumber').value.slice(-4),
      cardType: paymentMode
    };
    savePaymentMethod(paymentDetails);
  } else if (paymentMode === 'UPI') {
    paymentDetails = {
      method: paymentMode,
      upiId: document.getElementById('upiId').value
    };
    savePaymentMethod(paymentDetails);
  }
  
  // Save buyer order
  const orderId = 'ORD-' + String(Date.now()).slice(-6);
  const order = {
    id: orderId,
    items: cart.map(item => ({ name: item.name, qty: item.qty, price: item.price, sellerId: item.sellerId, sellerEmail: item.sellerEmail, sellerName: item.sellerName })),
    total: total,
    paymentMode: paymentMode,
    paymentDetails: paymentDetails,
    buyerEmail: currentBuyer.email,
    date: new Date().toISOString().split('T')[0],
    status: 'Confirmed'
  };
  
  const orders = JSON.parse(localStorage.getItem('agro_buyer_orders') || '[]');
  orders.push(order);
  localStorage.setItem('agro_buyer_orders', JSON.stringify(orders));
  
  // Create seller orders for seller products
  const sellerOrders = JSON.parse(localStorage.getItem('agro_seller_orders') || '[]');
  cart.forEach(item => {
    if (item.sellerId) {
      sellerOrders.push({
        id: `SORD-${orderId}-${item.id}`,
        orderId,
        sellerId: item.sellerId,
        sellerEmail: item.sellerEmail,
        buyerEmail: currentBuyer.email,
        item: { name: item.name, qty: item.qty, price: item.price },
        total: item.price * item.qty,
        paymentMode: paymentMode,
        date: new Date().toISOString().split('T')[0],
        status: 'Confirmed'
      });
    }
  });
  localStorage.setItem('agro_seller_orders', JSON.stringify(sellerOrders));
  
  cart = [];
  saveCart();
  renderCartCount();
  showPage('products');
  showToast(`Order placed for ₹${total} with ${paymentMode}.`);
}

function savePaymentMethod(details) {
  const payments = JSON.parse(localStorage.getItem('agro_buyer_payments') || '[]');
  const exists = payments.some(p => 
    p.method === details.method && 
    ((p.cardNumber && p.cardNumber === details.cardNumber) || (p.upiId && p.upiId === details.upiId))
  );
  if (!exists) {
    payments.push(details);
    localStorage.setItem('agro_buyer_payments', JSON.stringify(payments));
  }
}

function showToast(message) {
  const t = document.getElementById('toast');
  t.textContent = '✅ ' + message;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}

function toggleBuyerMenu() {
  const panel = document.getElementById('buyerAppPanel');
  panel.classList.toggle('open');
}

function editBuyerProfile() {
  const content = document.getElementById('buyerAppContent');
  const name = currentBuyer?.name || 'Buyer';
  const address = currentBuyer?.address || '';
  const phone = currentBuyer?.phone || '';
  const email = currentBuyer?.email || 'N/A';
  
  content.innerHTML = `
    <div class="section-title">Edit Profile</div>
    <div style="margin-top:12px;">
      <div class="form-group">
        <label>Name</label>
        <input id="editName" type="text" value="${name}" placeholder="Your name" />
      </div>
      <div class="form-group">
        <label>Email</label>
        <input id="editEmail" type="email" value="${email}" readonly style="background:#f5f5f5;cursor:not-allowed;" />
      </div>
      <div class="form-group">
        <label>Phone</label>
        <input id="editPhone" type="text" value="${phone}" placeholder="10-digit phone number" />
      </div>
      <div class="form-group">
        <label>Address</label>
        <textarea id="editAddress" placeholder="Delivery address" style="min-height:100px;border-radius:12px;padding:12px;border:1px solid var(--border);width:100%;font-family:inherit;resize:vertical;">${address}</textarea>
      </div>
      <div class="modal-actions">
        <button class="btn-cancel" onclick="showBuyerApp('profile')">Cancel</button>
        <button class="btn-primary" onclick="saveProfileChanges()">Save Changes</button>
      </div>
    </div>
  `;
}

function saveProfileChanges() {
  const name = document.getElementById('editName').value.trim();
  const phone = document.getElementById('editPhone').value.trim();
  const address = document.getElementById('editAddress').value.trim();

  if (!name) {
    alert('Please enter your name.');
    return;
  }
  if (phone && !/^\d{10}$/.test(phone)) {
    alert('Please enter a valid 10-digit phone number.');
    return;
  }
  if (!address) {
    alert('Please enter your address.');
    return;
  }

  currentBuyer.name = name;
  currentBuyer.phone = phone;
  currentBuyer.address = address;
  saveCurrentBuyer(currentBuyer);
  renderBuyerProfile();
  showBuyerApp('profile');
  showToast('Profile updated successfully.');
}

function showBuyerApp(section) {
  const content = document.getElementById('buyerAppContent');
  const name = currentBuyer?.name || 'Buyer';
  const address = currentBuyer?.address || 'Not provided';
  const phone = currentBuyer?.phone || 'N/A';
  const email = currentBuyer?.email || 'N/A';
  
  if (section === 'profile') {
    content.innerHTML = `
      <div class="section-title">My Profile</div>
      <div style="margin-top:12px;">
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Address:</strong> ${address}</p>
        <div style="margin-top:16px;">
          <button class="btn-primary" onclick="editBuyerProfile()" style="width:100%;">Edit Profile</button>
        </div>
      </div>
    `;
  } else if (section === 'orders') {
    const allOrders = JSON.parse(localStorage.getItem('agro_buyer_orders') || '[]');
    const buyerOrders = allOrders.filter(o => o.buyerEmail === email);
    if (!buyerOrders.length) {
      content.innerHTML = `<div class="section-title">My Orders</div><p>No orders yet. Your purchased items will appear here.</p>`;
    } else {
      let ordersHtml = `<div class="section-title">My Orders (${buyerOrders.length})</div><div style="margin-top:12px;">`;
      buyerOrders.forEach(order => {
        ordersHtml += `
          <div style="border:1px solid #e2efde;border-radius:8px;padding:10px;margin-bottom:10px;background:#f8fbf5;">
            <strong>Order ${order.id}</strong> - ₹${order.total} (${order.date})<br/>
            <small>Status: ${order.status} | Payment: ${order.paymentMode}</small><br/>
            <small>${order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</small>
          </div>
        `;
      });
      ordersHtml += '</div>';
      content.innerHTML = ordersHtml;
    }
  } else if (section === 'payments') {
    const savedPayments = JSON.parse(localStorage.getItem('agro_buyer_payments') || '[]');
    let paymentsHtml = '<div class="section-title">My Saved Payment</div><div style="margin-top:12px;display:grid;gap:10px;">';
    
    if (savedPayments.length === 0) {
      paymentsHtml += '<p style="color:var(--muted);">No saved payment methods yet. Add a payment method during checkout.</p>';
    } else {
      savedPayments.forEach(payment => {
        if (payment.method === 'Credit Card' || payment.method === 'Debit Card') {
          paymentsHtml += `
            <div style="border:1px solid #e2efde;border-radius:8px;padding:12px;background:#f8fbf5;">
              <strong>💳 ${payment.method}</strong><br/>
              <small>Card ending in ***${payment.cardNumber}</small>
            </div>
          `;
        } else if (payment.method === 'UPI') {
          paymentsHtml += `
            <div style="border:1px solid #e2efde;border-radius:8px;padding:12px;background:#f8fbf5;">
              <strong>📱 UPI Payment</strong><br/>
              <small>${payment.upiId}</small>
            </div>
          `;
        }
      });
    }
    
    paymentsHtml += '</div>';
    content.innerHTML = paymentsHtml;
  }
}

function logoutBuyer() {
  localStorage.removeItem('agro_buyer_current');
  window.location = 'buyer-login.html';
}

window.addEventListener('DOMContentLoaded', () => {
  if (!currentBuyer) {
    window.location = 'buyer-login.html';
    return;
  }
  renderBuyerProfile();
  renderProducts();
  renderCartCount();
  showPage('products');
});
