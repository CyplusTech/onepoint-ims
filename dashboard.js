// ============================================
// CURRENT USER ROLE
// ============================================

// Get logged-in roles (session → local → fallback)
const CURRENT_USER_ROLES = [
    sessionStorage.getItem('userRole') || 
    localStorage.getItem('userRole') || 
    'owner'
].map(r => r.toLowerCase()); // lowercase for consistency

console.log('Logged in roles:', CURRENT_USER_ROLES);


// ============================================
// STORAGE KEYS
// ============================================
const STORAGE_KEYS = {
    inventory: 'onepoint_inventory',
    products: 'onepoint_products',
    orders: 'onepoint_orders',
    pendingSync: 'onepoint_pending_sync',
    whatsappSettings: 'onepoint_whatsapp',
    offlineMode: 'onepoint_offline_mode',
    lastSync: 'onepoint_last_sync'
};

// ============================================
// DATA STORAGE
// ============================================

// Sample products data with smart alerts fields
let productsData = [
    { id: 1, sku: 'SKU-001', name: 'Wireless Mouse', category: 'Electronics', stock: 150, price: 29.99, status: 'in-stock', dailyUsage: 15, reorderPoint: 50, supplier: 'Tech Supplies Inc.' },
    { id: 2, sku: 'SKU-002', name: 'USB-C Cable', category: 'Accessories', stock: 320, price: 12.99, status: 'in-stock', dailyUsage: 25, reorderPoint: 100, supplier: 'Global Electronics' },
    { id: 3, sku: 'SKU-003', name: 'Laptop Stand', category: 'Accessories', stock: 15, price: 45.99, status: 'low-stock', dailyUsage: 5, reorderPoint: 25, supplier: 'Office Pro Distributors' },
    { id: 4, sku: 'SKU-004', name: 'Mechanical Keyboard', category: 'Electronics', stock: 8, price: 89.99, status: 'low-stock', dailyUsage: 3, reorderPoint: 20, supplier: 'Tech Supplies Inc.' },
    { id: 5, sku: 'SKU-005', name: 'Webcam HD', category: 'Electronics', stock: 85, price: 59.99, status: 'in-stock', dailyUsage: 8, reorderPoint: 30, supplier: 'Global Electronics' },
    { id: 6, sku: 'SKU-006', name: 'Monitor 27"', category: 'Electronics', stock: 45, price: 299.99, status: 'in-stock', dailyUsage: 5, reorderPoint: 20, supplier: 'Tech Supplies Inc.' },
    { id: 7, sku: 'SKU-007', name: 'Desk Lamp', category: 'Office Supplies', stock: 12, price: 34.99, status: 'low-stock', dailyUsage: 2, reorderPoint: 10, supplier: 'Office Pro Distributors' },
    { id: 8, sku: 'SKU-008', name: 'Ergonomic Chair', category: 'Office Supplies', stock: 820, price: 249.99, status: 'in-stock', dailyUsage: 3, reorderPoint: 15, supplier: 'Office Pro Distributors' }
];

let ordersData = [
    { id: 1, orderId: '#ORD-1247', customer: 'Sarah Johnson', products: 5, total: 1240.00, status: 'completed', date: 'Feb 6, 2026' },
    { id: 2, orderId: '#ORD-1246', customer: 'Michael Chen', products: 3, total: 850.00, status: 'pending', date: 'Feb 6, 2026' },
    { id: 3, orderId: '#ORD-1245', customer: 'Emma Davis', products: 8, total: 2130.00, status: 'completed', date: 'Feb 5, 2026' },
    { id: 4, orderId: '#ORD-1244', customer: 'James Wilson', products: 2, total: 450.00, status: 'pending', date: 'Feb 5, 2026' },
    { id: 5, orderId: '#ORD-1243', customer: 'Lisa Anderson', products: 6, total: 1890.00, status: 'completed', date: 'Feb 4, 2026' }
];

let suppliersData = [
    { id: 1, name: 'Tech Supplies Inc.', contact: 'John Smith', email: 'john@techsupplies.com', phone: '+1 555-0123', products: 45 },
    { id: 2, name: 'Global Electronics', contact: 'Maria Garcia', email: 'maria@globalelec.com', phone: '+1 555-0456', products: 32 },
    { id: 3, name: 'Office Pro Distributors', contact: 'David Lee', email: 'david@officepro.com', phone: '+1 555-0789', products: 28 }
];

let categoriesData = [
    { id: 1, name: 'Electronics', products: 145, description: 'Electronic devices and components' },
    { id: 2, name: 'Accessories', products: 89, description: 'Computer and device accessories' },
    { id: 3, name: 'Office Supplies', products: 67, description: 'Office furniture and supplies' }
];

let stockData = [
    { id: 1, product: 'Wireless Mouse', sku: 'SKU-001', current: 150, min: 50, status: 'healthy' },
    { id: 2, product: 'Laptop Stand', sku: 'SKU-003', current: 15, min: 25, status: 'low' },
    { id: 3, product: 'Mechanical Keyboard', sku: 'SKU-004', current: 0, min: 20, status: 'out' },
    { id: 4, product: 'Webcam HD', sku: 'SKU-005', current: 85, min: 30, status: 'healthy' }
];

let adjustmentsData = [
    { id: 1, date: 'Feb 6, 2026', product: 'Wireless Mouse', type: 'Addition', quantity: '+50', reason: 'Stock replenishment', user: 'Admin' },
    { id: 2, date: 'Feb 5, 2026', product: 'USB-C Cable', type: 'Removal', quantity: '-10', reason: 'Damaged items', user: 'Manager' },
    { id: 3, date: 'Feb 4, 2026', product: 'Monitor 27"', type: 'Addition', quantity: '+20', reason: 'New shipment', user: 'Admin' }
];

let usersData = [
    { id: 1, name: 'Admin User', email: 'admin@onepoint.com', role: 'Administrator', status: 'Active', lastLogin: 'Feb 6, 2026' },
    { id: 2, name: 'Manager User', email: 'manager@onepoint.com', role: 'Manager', status: 'Active', lastLogin: 'Feb 5, 2026' },
    { id: 3, name: 'Staff User', email: 'staff@onepoint.com', role: 'Staff', status: 'Active', lastLogin: 'Feb 3, 2026' }
];

let pendingSync = [];
let isOffline = false;
let whatsappSentToday = 28;

// ============================================
// UTILITY FUNCTIONS
// ============================================

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function getStatusBadge(status) {
    const statusMap = {
        'in-stock': { class: 'success', text: 'In Stock' },
        'low-stock': { class: 'warning', text: 'Low Stock' },
        'out-of-stock': { class: 'danger', text: 'Out of Stock' },
        'completed': { class: 'success', text: 'Completed' },
        'pending': { class: 'warning', text: 'Pending' },
        'healthy': { class: 'success', text: 'Healthy' },
        'low': { class: 'warning', text: 'Low Stock' },
        'out': { class: 'danger', text: 'Out of Stock' }
    };

    const badge = statusMap[status] || { class: 'info', text: status };
    return `<span class="status-badge ${badge.class}"><span class="status-dot"></span>${badge.text}</span>`;
}

// ============================================
// SMART ALERTS LOGIC
// ============================================

function calculateSmartAlert(product) {
    const daysUntilEmpty = Math.floor(product.stock / product.dailyUsage);
    const isLow = product.stock <= product.reorderPoint;
    const isOverstocked = product.stock > (product.dailyUsage * 60); // More than 60 days
    
    let alertType = 'info';
    let message = '';
    let priority = 0;
    
    if (daysUntilEmpty <= 3 && daysUntilEmpty >= 0) {
        alertType = 'critical';
        message = `🚨 Critical: You will run out of ${product.name} in ${daysUntilEmpty} days`;
        priority = 3;
    } else if (isLow) {
        alertType = 'warning';
        message = `⚠️ Low Stock: You will run out of ${product.name} in ${daysUntilEmpty} days at current sales rate`;
        priority = 2;
    } else if (isOverstocked) {
        alertType = 'warning';
        message = `💰 Overstocked: ${product.name} is overstocked (capital locked for ${daysUntilEmpty} days)`;
        priority = 1;
    } else {
        alertType = 'info';
        message = `✅ ${product.name} stock healthy for ${daysUntilEmpty} days`;
        priority = 0;
    }
    
    return { 
        alertType, 
        message, 
        daysUntilEmpty,
        priority,
        product
    };
}

function renderSmartAlerts(filter = 'all') {
    const alertsList = document.getElementById('smartAlertsList');
    if (!alertsList) return;
    
    const alerts = productsData.map(product => calculateSmartAlert(product));
    
    // Filter alerts
    let filteredAlerts = alerts;
    if (filter === 'critical') {
        filteredAlerts = alerts.filter(a => a.alertType === 'critical');
    } else if (filter === 'warning') {
        filteredAlerts = alerts.filter(a => a.alertType === 'warning');
    } else if (filter === 'info') {
        filteredAlerts = alerts.filter(a => a.alertType === 'info');
    }
    
    // Sort by priority (highest first)
    filteredAlerts.sort((a, b) => b.priority - a.priority);
    
    alertsList.innerHTML = filteredAlerts.map(alert => `
        <div class="alert-item ${alert.alertType}">
            <h4>${alert.product.name}</h4>
            <p>${alert.message}</p>
            <p style="font-size: 0.85em; color: var(--color-text-light);">
                Current stock: ${alert.product.stock} units | Daily usage: ${alert.product.dailyUsage} units | Reorder point: ${alert.product.reorderPoint}
            </p>
            <div class="alert-meta">
                <span>SKU: ${alert.product.sku}</span>
                <span>Supplier: ${alert.product.supplier}</span>
                <span>Category: ${alert.product.category}</span>
            </div>
            ${alert.alertType === 'critical' || alert.alertType === 'warning' ? `
                <div class="alert-actions">
                    <button class="btn btn-whatsapp btn-sm" onclick="sendReorderWhatsApp(${alert.product.id})">
                        📱 Send WhatsApp Alert
                    </button>
                    <button class="btn btn-primary btn-sm" onclick="createReorder(${alert.product.id})">
                        🛒 Create Order
                    </button>
                    <button class="btn btn-secondary btn-sm" onclick="adjustStock(${alert.product.id})">
                        ⚖️ Adjust Stock
                    </button>
                </div>
            ` : ''}
        </div>
    `).join('');
    
    // Update alert counts
    updateAlertCounts(alerts);
}

function updateAlertCounts(alerts) {
    const criticalCount = alerts.filter(a => a.alertType === 'critical').length;
    const warningCount = alerts.filter(a => a.alertType === 'warning' && a.priority === 2).length;
    const overstockedCount = alerts.filter(a => a.alertType === 'warning' && a.priority === 1).length;
    const healthyCount = alerts.filter(a => a.alertType === 'info').length;
    
    const criticalEl = document.getElementById('criticalAlertsCount');
    const warningEl = document.getElementById('warningAlertsCount');
    const overstockedEl = document.getElementById('overstockedCount');
    const healthyEl = document.getElementById('healthyStockCount');
    const lowStockEl = document.getElementById('lowStockCount');
    
    if (criticalEl) criticalEl.textContent = criticalCount;
    if (warningEl) warningEl.textContent = warningCount;
    if (overstockedEl) overstockedEl.textContent = overstockedCount;
    if (healthyEl) healthyEl.textContent = healthyCount;
    if (lowStockEl) lowStockEl.textContent = criticalCount + warningCount;
}

function renderDashboardAlertsSummary() {
    const summaryEl = document.getElementById('dashboardAlertsSummary');
    if (!summaryEl) return;
    
    const alerts = productsData.map(product => calculateSmartAlert(product));
    const topAlerts = alerts
        .filter(a => a.alertType === 'critical' || (a.alertType === 'warning' && a.priority === 2))
        .sort((a, b) => b.priority - a.priority)
        .slice(0, 3);
    
    if (topAlerts.length === 0) {
        summaryEl.innerHTML = `
            <div class="alert alert-success">
                <span class="alert-icon">✓</span>
                <div class="alert-content">
                    <div class="alert-title">All Systems Healthy</div>
                    <div>No critical or warning alerts at this time.</div>
                </div>
            </div>
        `;
        return;
    }
    
    summaryEl.innerHTML = topAlerts.map(alert => `
        <div class="alert-item ${alert.alertType}" style="margin-bottom: 0.75rem;">
            <h4 style="font-size: 0.95em;">${alert.product.name}</h4>
            <p style="font-size: 0.85em;">${alert.message}</p>
            <div class="alert-meta">
                <span>Stock: ${alert.product.stock}</span>
                <span>Days left: ${alert.daysUntilEmpty}</span>
            </div>
        </div>
    `).join('');
}

function filterAlerts(filter) {
    renderSmartAlerts(filter);
}

// ============================================
// WHATSAPP FUNCTIONS
// ============================================

function sendReorderWhatsApp(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    
    const alert = calculateSmartAlert(product);
    
    const message = `OnePoint IMS Alert 🚨

You will run out of ${product.name} in ${alert.daysUntilEmpty} days at current sales rate.

Current stock: ${product.stock} units
Daily usage: ${product.dailyUsage} units
Supplier: ${product.supplier}

Reply YES to reorder
Reply INFO for details`;
    
    console.log('Sending WhatsApp message:', message);
    
    if (isOffline) {
        addToPendingSync('whatsapp', { productId, message, timestamp: new Date().toISOString() });
        showToast('Queued', 'WhatsApp message queued for sending when online', 'info');
    } else {
        whatsappSentToday++;
        const sentEl = document.getElementById('whatsappSentToday');
        if (sentEl) sentEl.textContent = whatsappSentToday;
        showToast('📱 Sent!', `WhatsApp alert sent for ${product.name}`, 'success');
    }
}

function sendTestWhatsApp() {
    const phone = document.getElementById('managerPhone')?.value || '+234 801 234 5678';
    
    if (isOffline) {
        showToast('Offline', 'Cannot send test message while offline', 'error');
        return;
    }
    
    whatsappSentToday++;
    const sentEl = document.getElementById('whatsappSentToday');
    if (sentEl) sentEl.textContent = whatsappSentToday;
    
    showToast('📱 Test Sent!', `Test alert sent to ${phone}`, 'success');
}

function saveWhatsAppSettings() {
    const settings = {
        managerPhone: document.getElementById('managerPhone')?.value,
        summaryTime: document.getElementById('summaryTime')?.value,
        alertThreshold: document.getElementById('alertThreshold')?.value,
        enabled: document.getElementById('whatsappEnabled')?.value === 'true'
    };
    
    localStorage.setItem(STORAGE_KEYS.whatsappSettings, JSON.stringify(settings));
    
    if (isOffline) {
        addToPendingSync('settings', settings);
    }
    
    showToast('✅ Saved!', 'WhatsApp settings saved successfully', 'success');
}

// ============================================
// OFFLINE MODE FUNCTIONS
// ============================================

function addToPendingSync(action, data) {
    pendingSync.push({
        id: Date.now(),
        action,
        data,
        timestamp: new Date().toISOString()
    });
    saveToLocalStorage();
    updatePendingSyncDisplay();
    updateStats();
}

function updatePendingSyncDisplay() {
    const card = document.getElementById('pendingSyncCard');
    const list = document.getElementById('pendingSyncList');
    const count = document.getElementById('pendingItemsCount');
    const syncCount = document.getElementById('pendingSyncCount');
    
    if (pendingSync.length === 0) {
        if (card) card.style.display = 'none';
        if (syncCount) syncCount.textContent = '0';
        return;
    }
    
    if (card) card.style.display = 'block';
    if (count) count.textContent = `${pendingSync.length} items`;
    if (syncCount) syncCount.textContent = pendingSync.length;
    
    if (list) {
        list.innerHTML = pendingSync.map(item => `
            <div class="sync-item">
                <div>
                    <strong>${item.action.toUpperCase()}</strong>
                    <p style="font-size: 0.85em; color: var(--color-text-light); margin-top: 0.25rem;">
                        ${new Date(item.timestamp).toLocaleString()}
                    </p>
                </div>
                <span class="status-badge warning">Pending</span>
            </div>
        `).join('');
    }
}

function toggleOfflineMode() {
    isOffline = !isOffline;
    
    if (isOffline) {
        handleOffline();
    } else {
        handleOnline();
    }
}

function handleOnline() {
    isOffline = false;
    
    // Update UI
    const dotNav = document.getElementById('connectionDotNav');
    const textNav = document.getElementById('connectionTextNav');
    const statusText = document.getElementById('syncStatusText');
    
    if (dotNav) dotNav.className = 'status-dot-nav online';
    if (textNav) textNav.textContent = 'Online';
    if (statusText) statusText.textContent = 'Syncing...';
    
    showToast('✅ Online', 'Back online! Syncing data...', 'success');
    
    // Auto sync after 1 second
    setTimeout(() => {
        manualSync();
    }, 1000);
}

function handleOffline() {
    isOffline = true;
    
    // Update UI
    const dotNav = document.getElementById('connectionDotNav');
    const textNav = document.getElementById('connectionTextNav');
    const statusText = document.getElementById('syncStatusText');
    
    if (dotNav) dotNav.className = 'status-dot-nav offline';
    if (textNav) textNav.textContent = 'Offline';
    if (statusText) statusText.textContent = 'Working Offline';
    
    showToast('📴 Offline', 'Working offline - changes will sync when reconnected', 'info');
}

function manualSync() {
    if (isOffline) {
        showToast('❌ Cannot Sync', 'Cannot sync while offline', 'error');
        return;
    }
    
    const syncBtn = document.getElementById('syncBtn');
    const statusText = document.getElementById('syncStatusText');
    const lastSyncEl = document.getElementById('lastSyncTime');
    
    if (syncBtn) {
        syncBtn.style.animation = 'spin 1s linear infinite';
    }
    if (statusText) {
        statusText.textContent = 'Syncing...';
    }
    
    setTimeout(() => {
        // Process pending sync items
        if (pendingSync.length > 0) {
            console.log('Syncing pending items:', pendingSync);
            pendingSync = [];
            saveToLocalStorage();
            updatePendingSyncDisplay();
        }
        
        // Update UI
        if (syncBtn) {
            syncBtn.style.animation = '';
        }
        if (statusText) {
            statusText.textContent = 'All Synced';
        }
        if (lastSyncEl) {
            lastSyncEl.textContent = 'Just now';
        }
        
        localStorage.setItem(STORAGE_KEYS.lastSync, new Date().toISOString());
        
        showToast('✅ Synced!', 'All data synced successfully', 'success');
        updateStats();
    }, 1500);
}

function checkOnlineStatus() {
    if (!navigator.onLine) {
        handleOffline();
    }
}

// Listen for online/offline events
window.addEventListener('online', handleOnline);
window.addEventListener('offline', handleOffline);

// ============================================
// LOCAL STORAGE FUNCTIONS
// ============================================

function loadFromLocalStorage() {
    const storedProducts = localStorage.getItem(STORAGE_KEYS.products);
    if (storedProducts) {
        productsData = JSON.parse(storedProducts);
    }
    
    const storedOrders = localStorage.getItem(STORAGE_KEYS.orders);
    if (storedOrders) {
        ordersData = JSON.parse(storedOrders);
    }
    
    const storedPending = localStorage.getItem(STORAGE_KEYS.pendingSync);
    if (storedPending) {
        pendingSync = JSON.parse(storedPending);
    }
}

function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(productsData));
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(ordersData));
    localStorage.setItem(STORAGE_KEYS.pendingSync, JSON.stringify(pendingSync));
}

// Auto-save every 5 seconds
// setInterval(saveToLocalStorage, 5000);

// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(title, message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };

    toast.innerHTML = `
        <span class="toast-icon">${icons[type] || icons.info}</span>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 5000);
}

// ============================================
// PAGE NAVIGATION
// ============================================

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page-section').forEach(page =>
        page.classList.remove('active')
    );

    // Show selected page
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) selectedPage.classList.add('active');

    // Update sidebar
    document.querySelectorAll('.sidebar-link').forEach(link =>
        link.classList.remove('active')
    );
    event.target.closest('.sidebar-link')?.classList.add('active');

    // Close mobile sidebar
    if (window.innerWidth <= 1024) {
        document.getElementById('sidebar').classList.remove('active');
    }

      // ✅ PAGE-SPECIFIC RENDERING
    if (pageId === 'orders') renderOrders();
    if (pageId === 'suppliers') renderSuppliers();
    if (pageId === 'categories') renderCategories();
    if (pageId === 'stock') renderStock();             
    if (pageId === 'adjustments') renderAdjustments();  
    if (pageId === 'smart-alerts') renderSmartAlerts();
    if (pageId === 'users') renderUsers();
}


// ============================================
// SIDEBAR TOGGLE
// ============================================

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('active');
}

function toggleSearch() {
    const searchBar = document.getElementById('searchBar');
    const searchToggle = document.getElementById('searchToggle');
    searchBar.classList.toggle('active');
    searchToggle.classList.toggle('active');
    
    if (searchBar.classList.contains('active')) {
        document.getElementById('globalSearch').focus();
    }
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Reset form if exists
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// Close modal on background click
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
});

// Close modal on ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            closeModal(modal.id);
        });
    }
});

// ============================================
// PRODUCTS FUNCTIONS
// ============================================

function renderProducts(data = productsData) {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;

    tbody.innerHTML = data.map(product => `
        <tr>
            <td>${product.sku}</td>
            <td><strong>${product.name}</strong></td>
            <td>${product.category}</td>
            <td>${product.stock}</td>
            <td>${formatCurrency(product.price)}</td>
            <td>${getStatusBadge(product.status)}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn" onclick="editProduct(${product.id})" title="Edit">✏️</button>
                    <button class="action-btn danger" onclick="deleteProduct(${product.id})" title="Delete">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function searchProducts() {
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const filtered = productsData.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.sku.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    renderProducts(filtered);
}

function addProduct(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const newProduct = {
        id: productsData.length + 1,
        sku: formData.get('sku'),
        name: formData.get('productName'),
        category: formData.get('category'),
        stock: parseInt(formData.get('stock')),
        price: parseFloat(formData.get('price')),
        dailyUsage: parseInt(formData.get('dailyUsage') || 10),
        reorderPoint: parseInt(formData.get('reorderPoint') || 50),
        supplier: formData.get('supplier') || 'Not specified',
        status: parseInt(formData.get('stock')) > 50 ? 'in-stock' : 
                parseInt(formData.get('stock')) > 0 ? 'low-stock' : 'out-of-stock'
    };

    productsData.unshift(newProduct);
    
    if (isOffline) {
        addToPendingSync('create_product', newProduct);
    }
    
    renderProducts();
    renderSmartAlerts();
    updateStats();
    saveToLocalStorage();
    closeModal('addProductModal');
    showToast('✅ Success!', 'Product added successfully', 'success');
    form.reset();
}

function editProduct(id) {
    const product = productsData.find(p => p.id === id);
    if (product) {
        showToast('Edit Mode', `Editing ${product.name}`, 'info');
    }
}

function deleteProduct(id) {
    if (confirm('Are you sure you want to delete this product?')) {
        productsData = productsData.filter(p => p.id !== id);
        
        if (isOffline) {
            addToPendingSync('delete_product', { id });
        }
        
        renderProducts();
        renderSmartAlerts();
        updateStats();
        saveToLocalStorage();
        showToast('Deleted', 'Product deleted successfully', 'success');
    }
}

function exportProducts() {
    showToast('Exporting', 'Products exported to CSV', 'success');
}

function exportAlerts() {
    showToast('Exporting', 'Alerts exported to CSV', 'success');
}

// ============================================
// ORDERS FUNCTIONS
// ============================================

function renderOrders(data = ordersData) {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;

    tbody.innerHTML = data.map(order => `
        <tr>
            <td><strong>${order.orderId}</strong></td>
            <td>${order.customer}</td>
            <td>${order.products} items</td>
            <td><strong>${formatCurrency(order.total)}</strong></td>
            <td>${getStatusBadge(order.status)}</td>
            <td>${order.date}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn" onclick="viewOrder(${order.id})" title="View">👁️</button>
                    <button class="action-btn" onclick="editOrder(${order.id})" title="Edit">✏️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function renderRecentOrders() {
    const tbody = document.getElementById('recentOrdersTable');
    if (!tbody) return;

    const recentOrders = ordersData.slice(0, 3);
    tbody.innerHTML = recentOrders.map(order => `
        <tr>
            <td><strong>${order.orderId}</strong></td>
            <td>${order.customer}</td>
            <td>${order.products} items</td>
            <td><strong>${formatCurrency(order.total)}</strong></td>
            <td>${getStatusBadge(order.status)}</td>
            <td>${order.date}</td>
        </tr>
    `).join('');
}

function searchOrders() {
    const searchTerm = document.getElementById('orderSearch').value.toLowerCase();
    const filtered = ordersData.filter(order => 
        order.orderId.toLowerCase().includes(searchTerm) ||
        order.customer.toLowerCase().includes(searchTerm)
    );
    renderOrders(filtered);
}

function addOrder(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const newOrder = {
        id: ordersData.length + 1,
        orderId: `#ORD-${1248 + ordersData.length}`,
        customer: formData.get('customerName'),
        products: parseInt(formData.get('quantity')),
        total: Math.random() * 1000 + 500,
        status: formData.get('status').toLowerCase(),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    ordersData.unshift(newOrder);
    renderOrders();
    renderRecentOrders();
    closeModal('addOrderModal');
    showToast('Success!', 'Order created successfully', 'success');
    form.reset();
}

function viewOrder(id) {
    const order = ordersData.find(o => o.id === id);
    if (order) {
        showToast('View Order', `Viewing ${order.orderId}`, 'info');
    }
}

function editOrder(id) {
    const order = ordersData.find(o => o.id === id);
    if (order) {
        showToast('Edit Mode', `Editing ${order.orderId}`, 'info');
    }
}

function exportOrders() {
    showToast('Exporting', 'Orders exported to CSV', 'success');
}

// ============================================
// SUPPLIERS FUNCTIONS
// ============================================

function renderSuppliers() {
    const tbody = document.getElementById('suppliersTableBody');
    if (!tbody) return;

    tbody.innerHTML = suppliersData.map(supplier => `
        <tr>
            <td><strong>${supplier.name}</strong></td>
            <td>${supplier.contact}</td>
            <td>${supplier.email}</td>
            <td>${supplier.phone}</td>
            <td>${supplier.products} products</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn" onclick="viewSupplier(${supplier.id})" title="View">👁️</button>
                    <button class="action-btn" onclick="editSupplier(${supplier.id})" title="Edit">✏️</button>
                    <button class="action-btn danger" onclick="deleteSupplier(${supplier.id})" title="Delete">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function addSupplier(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const newSupplier = {
        id: suppliersData.length + 1,
        name: formData.get('supplierName'),
        contact: formData.get('contactPerson'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        products: 0
    };

    suppliersData.unshift(newSupplier);
    renderSuppliers();
    closeModal('addSupplierModal');
    showToast('Success!', 'Supplier added successfully', 'success');
    form.reset();
}

function viewSupplier(id) {
    const supplier = suppliersData.find(s => s.id === id);
    if (supplier) {
        showToast('View Supplier', `Viewing ${supplier.name}`, 'info');
    }
}

function editSupplier(id) {
    const supplier = suppliersData.find(s => s.id === id);
    if (supplier) {
        showToast('Edit Mode', `Editing ${supplier.name}`, 'info');
    }
}

function deleteSupplier(id) {
    if (confirm('Are you sure you want to delete this supplier?')) {
        suppliersData = suppliersData.filter(s => s.id !== id);
        renderSuppliers();
        showToast('Deleted', 'Supplier deleted successfully', 'success');
    }
}

// ============================================
// CATEGORIES FUNCTIONS
// ============================================

function renderCategories() {
    const tbody = document.getElementById('categoriesTableBody');
    if (!tbody) return;

    tbody.innerHTML = categoriesData.map(category => `
        <tr>
            <td><strong>${category.name}</strong></td>
            <td>${category.products} products</td>
            <td>${category.description}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn" onclick="editCategory(${category.id})" title="Edit">✏️</button>
                    <button class="action-btn danger" onclick="deleteCategory(${category.id})" title="Delete">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function addCategory(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const newCategory = {
        id: categoriesData.length + 1,
        name: formData.get('categoryName'),
        products: 0,
        description: formData.get('description')
    };

    categoriesData.unshift(newCategory);
    renderCategories();
    closeModal('addCategoryModal');
    showToast('Success!', 'Category added successfully', 'success');
    form.reset();
}

function editCategory(id) {
    const category = categoriesData.find(c => c.id === id);
    if (category) {
        showToast('Edit Mode', `Editing ${category.name}`, 'info');
    }
}

function deleteCategory(id) {
    if (confirm('Are you sure you want to delete this category?')) {
        categoriesData = categoriesData.filter(c => c.id !== id);
        renderCategories();
        showToast('Deleted', 'Category deleted successfully', 'success');
    }
}

// ============================================
// STOCK FUNCTIONS
// ============================================

function renderStock() {
    const tbody = document.getElementById('stockTableBody');
    if (!tbody) return;

    tbody.innerHTML = stockData.map(stock => `
        <tr>
            <td><strong>${stock.product}</strong></td>
            <td>${stock.sku}</td>
            <td>${stock.current}</td>
            <td>${stock.min}</td>
            <td>${getStatusBadge(stock.status)}</td>
            <td>
                ${stock.status === 'out' ? 
                    '<button class="btn btn-danger btn-sm">Urgent Reorder</button>' :
                    stock.status === 'low' ?
                    '<button class="btn btn-primary btn-sm">Reorder</button>' :
                    '<button class="btn btn-secondary btn-sm">Adjust</button>'
                }
            </td>
        </tr>
    `).join('');
}

// ============================================
// ADJUSTMENTS FUNCTIONS
// ============================================

function renderAdjustments() {
    const tbody = document.getElementById('adjustmentsTableBody');
    if (!tbody) return;

    tbody.innerHTML = adjustmentsData.map(adj => `
        <tr>
            <td>${adj.date}</td>
            <td>${adj.product}</td>
            <td><span class="status-badge ${adj.type === 'Addition' ? 'success' : 'danger'}">${adj.type}</span></td>
            <td><strong>${adj.quantity}</strong></td>
            <td>${adj.reason}</td>
            <td>${adj.user}</td>
        </tr>
    `).join('');
}

function addAdjustment(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const newAdjustment = {
        id: adjustmentsData.length + 1,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        product: formData.get('product'),
        type: formData.get('type'),
        quantity: (formData.get('type') === 'Addition' ? '+' : '-') + formData.get('quantity'),
        reason: formData.get('reason'),
        user: 'Admin'
    };

    adjustmentsData.unshift(newAdjustment);
    renderAdjustments();
    closeModal('adjustmentModal');
    showToast('Success!', 'Adjustment recorded successfully', 'success');
    form.reset();
}

// ============================================
// USERS FUNCTIONS
// ============================================

function renderUsers() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;

    tbody.innerHTML = usersData.map(user => `
        <tr>
            <td><strong>${user.name}</strong></td>
            <td>${user.email}</td>
            <td><span class="status-badge ${user.role === 'Administrator' ? 'success' : 'warning'}">${user.role}</span></td>
            <td><span class="status-badge ${user.status === 'Active' ? 'success' : 'danger'}">${user.status}</span></td>
            <td>${user.lastLogin}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn" onclick="editUser(${user.id})" title="Edit">✏️</button>
                    <button class="action-btn danger" onclick="deleteUser(${user.id})" title="Delete">🗑️</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function addUser(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const newUser = {
        id: usersData.length + 1,
        name: formData.get('fullName'),
        email: formData.get('email'),
        role: formData.get('role'),
        status: formData.get('status'),
        lastLogin: 'Never'
    };

    usersData.unshift(newUser);
    renderUsers();
    closeModal('addUserModal');
    showToast('Success!', 'User added successfully', 'success');
    form.reset();
}

function editUser(id) {
    const user = usersData.find(u => u.id === id);
    if (user) {
        showToast('Edit Mode', `Editing ${user.name}`, 'info');
    }
}

function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        usersData = usersData.filter(u => u.id !== id);
        renderUsers();
        showToast('Deleted', 'User deleted successfully', 'success');
    }
}

// ============================================
// SETTINGS FUNCTIONS
// ============================================

function saveSettings(event) {
    event.preventDefault();
    showToast('Success!', 'Settings saved successfully', 'success');
}


// ============================================
// STATISTICS UPDATE
// ============================================

function updateStats() {
    const alerts = productsData.map(product => calculateSmartAlert(product));
    const criticalCount = alerts.filter(a => a.alertType === 'critical').length;
    const warningCount = alerts.filter(a => a.alertType === 'warning').length;
    
    const pendingSyncEl = document.getElementById('pendingSyncCount');
    const lowStockEl = document.getElementById('lowStockCount');
    
    if (pendingSyncEl) pendingSyncEl.textContent = pendingSync.length;
    if (lowStockEl) lowStockEl.textContent = criticalCount + warningCount;
}

// ============================================
// USER MENU FUNCTIONS
// ============================================

function showNotifications() {
    showToast('Notifications', `You have ${pendingSync.length + 3} notifications`, 'info');
}

function showSettings() {
    showPage('settings');
}

function showUserMenu() {
    showToast('User Menu', 'Profile options coming soon', 'info');
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('OnePoint IMS Enhanced Dashboard Initialized');

    document.addEventListener('DOMContentLoaded', function() {
    console.log('OnePoint IMS Enhanced Dashboard Initialized');
    
    // Load from localStorage
    loadFromLocalStorage();
    
    // Check connection status
    checkOnlineStatus();
    
    // Render all data
    renderProducts();
    renderOrders(); 
    renderSuppliers();
    renderCategories();
    renderRecentOrders();
    renderSmartAlerts();
    renderDashboardAlertsSummary();
    updatePendingSyncDisplay();
    updateStats();
    
    // Show welcome toast
    setTimeout(() => {
        showToast('Welcome! 🎯', 'OnePoint IMS loaded with smart features', 'success');
    }, 500);
});
    
    // Load from localStorage
    loadFromLocalStorage();
    
    // Check connection status
    checkOnlineStatus();
    
    // Render all data
    renderProducts();
    renderOrders(); 
    renderSuppliers();
    renderCategories();
    renderRecentOrders();
    renderSmartAlerts();
    renderDashboardAlertsSummary();
    updatePendingSyncDisplay();
    updateStats();
    
    // Show welcome toast
    setTimeout(() => {
        showToast('Welcome! 🎯', 'OnePoint IMS loaded with smart features', 'success');
    }, 500);
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        toggleSearch();
    }
    
    // Ctrl/Cmd + S for sync
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        manualSync();
    }
});

// ============================================
// RESPONSIVE HELPERS
// ============================================

window.addEventListener('resize', function() {
    if (window.innerWidth > 1024) {
        document.getElementById('sidebar').classList.remove('active');
    }
});

// Add spin animation
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ============================================
// ROLE-BASED ELEMENT VISIBILITY
// ============================================

function enforceRoleVisibility() {
    // Sidebar links and sections
    const roleElements = document.querySelectorAll('[data-role]');

    roleElements.forEach(el => {
        const allowedRoles = el.dataset.role
            .split(',')
            .map(r => r.trim().toLowerCase());

        // Hide element if user has no matching role
        if (!allowedRoles.some(role => CURRENT_USER_ROLES.includes(role))) {
            el.style.display = 'none';
        }
    });
}

