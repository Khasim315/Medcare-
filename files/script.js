/* ==============================================
   MedCare – script.js
   Full JavaScript functionality
   Author: MedCare Project
   ================================================ */

// ── Wait for DOM to fully load ──
document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  renderMedicines();
  initSearch();
  initNavbarScroll();
  initContactForm();
  initScrollTop();
  initCartButtons();
  initCategoryFilter();
  initPasswordStrength();
  initNavActiveLinks();
});

/* ================================================
   1. MEDICINE DATA – Dummy data for medicines
   ================================================ */
const medicines = [
  {
    id: 1, name: 'Paracetamol 500mg', category: 'pain',
    price: 32, originalPrice: 45,
    uses: 'Relieves headache, fever, mild to moderate pain. Safe for all ages.',
    icon: 'bi-capsule-pill', badge: 'pain'
  },
  {
    id: 2, name: 'Ibuprofen 400mg', category: 'pain',
    price: 58, originalPrice: 75,
    uses: 'Anti-inflammatory for pain, swelling, arthritis, and menstrual cramps.',
    icon: 'bi-capsule', badge: 'pain'
  },
  {
    id: 3, name: 'Amoxicillin 250mg', category: 'antibiotic',
    price: 120, originalPrice: 150,
    uses: 'Broad-spectrum antibiotic for bacterial infections of ear, throat, lungs.',
    icon: 'bi-eyedropper', badge: 'antibiotic'
  },
  {
    id: 4, name: 'Azithromycin 500mg', category: 'antibiotic',
    price: 165, originalPrice: 200,
    uses: 'Treats respiratory tract infections, skin infections, and STIs.',
    icon: 'bi-bandaid', badge: 'antibiotic'
  },
  {
    id: 5, name: 'Vitamin C 1000mg', category: 'vitamin',
    price: 89, originalPrice: 110,
    uses: 'Boosts immunity, promotes skin health, and aids iron absorption.',
    icon: 'bi-brightness-high', badge: 'vitamin'
  },
  {
    id: 6, name: 'Vitamin D3 60000 IU', category: 'vitamin',
    price: 145, originalPrice: 180,
    uses: 'Supports bone health, immune function, and calcium absorption.',
    icon: 'bi-sun', badge: 'vitamin'
  },
  {
    id: 7, name: 'Metoprolol 50mg', category: 'heart',
    price: 72, originalPrice: 90,
    uses: 'Beta-blocker for high blood pressure and heart failure management.',
    icon: 'bi-heart-pulse', badge: 'heart'
  },
  {
    id: 8, name: 'Atorvastatin 20mg', category: 'heart',
    price: 98, originalPrice: 130,
    uses: 'Lowers bad cholesterol (LDL) and reduces risk of heart disease.',
    icon: 'bi-heart', badge: 'heart'
  },
  {
    id: 9, name: 'Cetirizine 10mg', category: 'cold',
    price: 28, originalPrice: 40,
    uses: 'Antihistamine for cold, allergies, runny nose, and sneezing.',
    icon: 'bi-wind', badge: 'cold'
  },
  {
    id: 10, name: 'Cough Syrup Benadryl', category: 'cold',
    price: 115, originalPrice: 140,
    uses: 'Relieves dry cough, throat irritation, and cold-related symptoms.',
    icon: 'bi-droplet', badge: 'cold'
  },
  {
    id: 11, name: 'Metformin 500mg', category: 'diabetes',
    price: 45, originalPrice: 60,
    uses: 'First-line treatment for type 2 diabetes; controls blood sugar levels.',
    icon: 'bi-activity', badge: 'diabetes'
  },
  {
    id: 12, name: 'Glipizide 5mg', category: 'diabetes',
    price: 62, originalPrice: 80,
    uses: 'Stimulates insulin release to lower blood glucose in type 2 diabetes.',
    icon: 'bi-thermometer', badge: 'diabetes'
  }
];

/* ── Category badge label map ── */
const badgeLabels = {
  pain: 'Pain Relief', antibiotic: 'Antibiotic',
  vitamin: 'Vitamin', heart: 'Heart Care',
  cold: 'Cold & Flu', diabetes: 'Diabetes'
};

/* ── Cart state ── */
let cart = [];

/* ================================================
   2. RENDER MEDICINE CARDS
   ================================================ */
function renderMedicines(filter = 'all') {
  const grid = document.getElementById('medicineGrid');
  if (!grid) return;

  // Filter medicines by category
  const filtered = filter === 'all'
    ? medicines
    : medicines.filter(m => m.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="col-12 text-center py-5">
      <i class="bi bi-emoji-frown display-4 text-muted"></i>
      <p class="text-muted mt-2">No medicines found in this category.</p>
    </div>`;
    return;
  }

  // Build HTML for each medicine card
  grid.innerHTML = filtered.map((med, i) => {
    const discount = Math.round(((med.originalPrice - med.price) / med.originalPrice) * 100);
    return `
    <div class="col-sm-6 col-lg-4 col-xl-3" style="animation-delay:${i * 0.07}s">
      <div class="medicine-card">
        <!-- Medicine image area with icon -->
        <div class="med-img-wrap">
          <i class="bi ${med.icon} med-icon"></i>
          <span class="med-category-badge badge-${med.badge}">${badgeLabels[med.category]}</span>
        </div>
        <!-- Medicine details -->
        <div class="med-card-body">
          <div class="med-name">${med.name}</div>
          <div class="med-uses">${med.uses}</div>
          <!-- Price row -->
          <div class="med-price-row">
            <div>
              <span class="med-price">₹${med.price}</span>
              <span class="med-original-price ms-2">₹${med.originalPrice}</span>
            </div>
            <span class="med-discount">${discount}% off</span>
          </div>
          <!-- Add to cart button -->
          <button class="btn btn-add-cart" onclick="addToCart(${med.id})">
            <i class="bi bi-cart-plus me-1"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

/* ================================================
   3. CATEGORY FILTER TABS
   ================================================ */
function initCategoryFilter() {
  const tabs = document.querySelectorAll('#categoryTabs .btn-filter');
  tabs.forEach(tab => {
    tab.addEventListener('click', function () {
      // Remove active from all tabs
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      // Re-render with selected category
      renderMedicines(this.dataset.cat);
    });
  });
}

/* ================================================
   4. MEDICINE SEARCH FILTER
   ================================================ */
function initSearch() {
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', function () {
    const query = this.value.trim().toLowerCase();
    // Show/hide clear button
    clearBtn.style.display = query.length > 0 ? 'block' : 'none';
    performSearch(query);
  });
}

function performSearch(query) {
  const resultsDiv = document.getElementById('searchResults');
  if (!resultsDiv) return;

  // Show placeholder when empty
  if (query === '') {
    resultsDiv.innerHTML = `
      <div class="col-12 text-center search-placeholder">
        <i class="bi bi-search display-4 text-muted"></i>
        <p class="text-muted mt-2">Start typing to search medicines...</p>
      </div>`;
    return;
  }

  // Filter medicines by name, category, or uses
  const results = medicines.filter(m =>
    m.name.toLowerCase().includes(query) ||
    m.category.toLowerCase().includes(query) ||
    m.uses.toLowerCase().includes(query) ||
    badgeLabels[m.category].toLowerCase().includes(query)
  );

  if (results.length === 0) {
    resultsDiv.innerHTML = `
      <div class="col-12 text-center py-4">
        <i class="bi bi-search display-4 text-muted"></i>
        <p class="text-muted mt-2">No medicine found for "<strong>${query}</strong>"</p>
        <p class="text-muted small">Try searching: Paracetamol, Vitamin, Antibiotic...</p>
      </div>`;
    return;
  }

  // Render search result cards
  resultsDiv.innerHTML = results.map((med, i) => {
    const discount = Math.round(((med.originalPrice - med.price) / med.originalPrice) * 100);
    return `
    <div class="col-sm-6 col-lg-4 col-xl-3" style="animation-delay:${i * 0.07}s">
      <div class="medicine-card">
        <div class="med-img-wrap">
          <i class="bi ${med.icon} med-icon"></i>
          <span class="med-category-badge badge-${med.badge}">${badgeLabels[med.category]}</span>
        </div>
        <div class="med-card-body">
          <div class="med-name">${highlightMatch(med.name, query)}</div>
          <div class="med-uses">${med.uses}</div>
          <div class="med-price-row">
            <div>
              <span class="med-price">₹${med.price}</span>
              <span class="med-original-price ms-2">₹${med.originalPrice}</span>
            </div>
            <span class="med-discount">${discount}% off</span>
          </div>
          <button class="btn btn-add-cart" onclick="addToCart(${med.id})">
            <i class="bi bi-cart-plus me-1"></i> Add to Cart
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

// Highlight matching text in search results
function highlightMatch(text, query) {
  if (!query) return text;
  const regex = new RegExp(`(${query})`, 'gi');
  return text.replace(regex, '<mark style="background:rgba(14,165,233,0.2);border-radius:3px;padding:0 2px;">$1</mark>');
}

// Clear search input and reset results
function clearSearch() {
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearch');
  if (searchInput) { searchInput.value = ''; }
  if (clearBtn) { clearBtn.style.display = 'none'; }
  performSearch('');
}

/* ================================================
   5. DARK / LIGHT MODE TOGGLE
   ================================================ */
function initTheme() {
  // Load saved theme from localStorage
  const saved = localStorage.getItem('medcareTheme') || 'light';
  applyTheme(saved);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const icon = document.getElementById('themeIcon');
  if (icon) {
    icon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
  }
  localStorage.setItem('medcareTheme', theme);
}

// Toggle button click handler
document.addEventListener('click', function (e) {
  if (e.target.closest('#themeToggle')) {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  }
});

/* ================================================
   6. CART FUNCTIONALITY
   ================================================ */
function initCartButtons() {
  // Open cart offcanvas when cart button is clicked
  const cartBtn = document.getElementById('cartBtn');
  const cartBtnMobile = document.getElementById('cartBtnMobile');
  const offcanvas = new bootstrap.Offcanvas(document.getElementById('cartOffcanvas'));

  if (cartBtn) cartBtn.addEventListener('click', () => offcanvas.show());
  if (cartBtnMobile) cartBtnMobile.addEventListener('click', () => offcanvas.show());
}

function addToCart(medId) {
  // Find medicine by ID
  const med = medicines.find(m => m.id === medId);
  if (!med) return;

  // Check if already in cart
  const existing = cart.find(item => item.id === medId);
  if (existing) {
    existing.qty += 1; // Increase quantity
  } else {
    cart.push({ ...med, qty: 1 }); // Add new item
  }

  updateCartUI();
  showToast(`<i class="bi bi-check-circle-fill me-2 text-success"></i>${med.name} added to cart!`);
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Update cart count badges
  ['cartCount', 'cartCountMobile'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = count;
  });

  // Update cart body
  const cartBody = document.getElementById('cartBody');
  const cartFooter = document.getElementById('cartFooter');
  const cartTotal = document.getElementById('cartTotal');

  if (!cartBody) return;

  if (cart.length === 0) {
    // Show empty cart message
    cartBody.innerHTML = `
      <div class="empty-cart text-center py-5">
        <i class="bi bi-cart-x display-3 text-muted"></i>
        <p class="text-muted mt-3">Your cart is empty.<br>Add some medicines!</p>
      </div>`;
    if (cartFooter) cartFooter.style.display = 'none';
    return;
  }

  // Build cart items HTML
  cartBody.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-icon"><i class="bi ${item.icon}"></i></div>
      <div class="flex-grow-1">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price} × ${item.qty} = ₹${(item.price * item.qty).toFixed(2)}</div>
      </div>
      <div class="d-flex align-items-center gap-1">
        <button class="cart-qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
        <span style="min-width:20px;text-align:center;font-weight:700;font-size:0.85rem;">${item.qty}</span>
        <button class="cart-qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        <button class="cart-remove ms-2" onclick="removeFromCart(${item.id})" title="Remove">
          <i class="bi bi-trash3"></i>
        </button>
      </div>
    </div>`).join('');

  if (cartFooter) cartFooter.style.display = 'block';
  if (cartTotal) cartTotal.textContent = `₹${total.toFixed(2)}`;
}

// Change quantity of a cart item
function changeQty(medId, delta) {
  const item = cart.find(i => i.id === medId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== medId); // Remove if qty reaches 0
  }
  updateCartUI();
}

// Remove item from cart
function removeFromCart(medId) {
  cart = cart.filter(i => i.id !== medId);
  updateCartUI();
}

// Checkout (demo)
function checkout() {
  showToast('<i class="bi bi-bag-check-fill me-2 text-success"></i>Order placed successfully! (Demo)');
  cart = [];
  updateCartUI();
  // Close the offcanvas
  const offcanvasEl = document.getElementById('cartOffcanvas');
  const offcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
  if (offcanvas) offcanvas.hide();
}

/* ================================================
   7. BMI CALCULATOR
   ================================================ */
function calculateBMI() {
  const weight = parseFloat(document.getElementById('bmiWeight').value);
  const height = parseFloat(document.getElementById('bmiHeight').value);
  const resultDiv = document.getElementById('bmiResult');

  // Validate inputs
  if (!weight || !height || weight <= 0 || height <= 0) {
    showToast('<i class="bi bi-exclamation-circle me-2 text-warning"></i>Please enter valid weight and height!');
    return;
  }

  // BMI Formula: weight (kg) / (height in meters)^2
  const heightM = height / 100;
  const bmi = (weight / (heightM * heightM)).toFixed(1);

  let category, advice, markerLeft, color;

  // Determine category based on BMI value
  if (bmi < 18.5) {
    category = '⚠️ Underweight';
    advice = 'Your BMI suggests you are underweight. Consider a balanced diet with more calories and consult a nutritionist.';
    markerLeft = Math.min((bmi / 18.5) * 25, 24);
    color = '#60a5fa';
  } else if (bmi < 25) {
    category = '✅ Normal Weight';
    advice = 'Great! You have a healthy BMI. Maintain it with a balanced diet and regular exercise.';
    markerLeft = 25 + ((bmi - 18.5) / 6.5) * 25;
    color = '#34d399';
  } else if (bmi < 30) {
    category = '⚠️ Overweight';
    advice = 'You are slightly overweight. Regular exercise (30 min/day) and reduced calorie intake can help.';
    markerLeft = 50 + ((bmi - 25) / 5) * 25;
    color = '#fbbf24';
  } else {
    category = '🔴 Obese';
    advice = 'Your BMI indicates obesity. Please consult a doctor for a personalised weight management plan.';
    markerLeft = Math.min(75 + ((bmi - 30) / 10) * 25, 96);
    color = '#f87171';
  }

  // Update UI
  document.getElementById('bmiScore').textContent = bmi;
  document.getElementById('bmiCategory').textContent = category;
  document.getElementById('bmiCategory').style.color = color;
  document.getElementById('bmiMarker').style.left = `${markerLeft}%`;
  document.getElementById('bmiAdvice').textContent = advice;

  // Show result section
  resultDiv.style.display = 'block';
  resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ================================================
   8. CONTACT FORM VALIDATION
   ================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    e.stopPropagation();

    // Clear previous validation state
    form.querySelectorAll('.form-control, .form-select').forEach(el => {
      el.classList.remove('is-valid', 'is-invalid');
    });

    let valid = true;

    // Validate Name
    const name = document.getElementById('contactName');
    if (!name.value.trim() || name.value.trim().length < 2) {
      name.classList.add('is-invalid'); valid = false;
    } else { name.classList.add('is-valid'); }

    // Validate Email
    const email = document.getElementById('contactEmail');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      email.classList.add('is-invalid'); valid = false;
    } else { email.classList.add('is-valid'); }

    // Validate Subject
    const subject = document.getElementById('contactSubject');
    if (!subject.value) {
      subject.classList.add('is-invalid'); valid = false;
    } else { subject.classList.add('is-valid'); }

    // Validate Message
    const message = document.getElementById('contactMessage');
    if (!message.value.trim() || message.value.trim().length < 10) {
      message.classList.add('is-invalid'); valid = false;
    } else { message.classList.add('is-valid'); }

    // If valid, show success message
    if (valid) {
      form.style.display = 'none';
      const successMsg = document.getElementById('formSuccess');
      if (successMsg) successMsg.style.display = 'block';
      showToast('<i class="bi bi-check-circle-fill me-2 text-success"></i>Message sent successfully!');

      // Reset form after 5 seconds (demo)
      setTimeout(() => {
        form.reset();
        form.style.display = 'block';
        successMsg.style.display = 'none';
        form.querySelectorAll('.form-control, .form-select').forEach(el => {
          el.classList.remove('is-valid', 'is-invalid');
        });
      }, 5000);
    }
  });
}

/* ================================================
   9. LOGIN & REGISTER MODAL
   ================================================ */

// Switch between login and register tabs
function switchTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');

  if (tab === 'login') {
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
  } else {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    loginTab.classList.remove('active');
    registerTab.classList.add('active');
  }
}

// Show register tab when register button clicked
function showRegister() {
  setTimeout(() => switchTab('register'), 150);
}

// Handle login
function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errorDiv = document.getElementById('loginError');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validation
  if (!emailRegex.test(email)) {
    showAuthError('loginError', 'Please enter a valid email address.');
    return;
  }
  if (password.length < 6) {
    showAuthError('loginError', 'Password must be at least 6 characters.');
    return;
  }

  // Demo success (no real backend)
  errorDiv.style.display = 'none';
  showToast('<i class="bi bi-check-circle-fill me-2 text-success"></i>Login successful! Welcome back.');
  const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
  if (modal) modal.hide();
}

// Handle register
function handleRegister() {
  const firstName = document.getElementById('regFirstName').value.trim();
  const lastName  = document.getElementById('regLastName').value.trim();
  const email     = document.getElementById('regEmail').value.trim();
  const phone     = document.getElementById('regPhone').value.trim();
  const password  = document.getElementById('regPassword').value;
  const agree     = document.getElementById('agreeTerms').checked;

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validation checks
  if (!firstName || !lastName) {
    showAuthError('registerError', 'Please enter your full name.'); return;
  }
  if (!emailRegex.test(email)) {
    showAuthError('registerError', 'Please enter a valid email.'); return;
  }
  if (phone && !/^[+\d\s-]{7,15}$/.test(phone)) {
    showAuthError('registerError', 'Please enter a valid phone number.'); return;
  }
  if (password.length < 8) {
    showAuthError('registerError', 'Password must be at least 8 characters.'); return;
  }
  if (!agree) {
    showAuthError('registerError', 'Please agree to the Terms & Privacy Policy.'); return;
  }

  // Demo success
  document.getElementById('registerError').style.display = 'none';
  showToast(`<i class="bi bi-check-circle-fill me-2 text-success"></i>Account created! Welcome, ${firstName}!`);
  const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
  if (modal) modal.hide();
}

function showAuthError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

/* ================================================
   10. PASSWORD STRENGTH INDICATOR
   ================================================ */
function initPasswordStrength() {
  const passInput = document.getElementById('regPassword');
  const strengthDiv = document.getElementById('passStrength');
  if (!passInput || !strengthDiv) return;

  passInput.addEventListener('input', function () {
    const val = this.value;
    let strength = 0, label = '', color = '';

    if (val.length >= 8) strength++;
    if (/[A-Z]/.test(val)) strength++;
    if (/[0-9]/.test(val)) strength++;
    if (/[^A-Za-z0-9]/.test(val)) strength++;

    // Map strength score to label and color
    if (val.length === 0) { strengthDiv.innerHTML = ''; return; }
    if (strength <= 1) { label = 'Weak'; color = '#ef4444'; }
    else if (strength === 2) { label = 'Fair'; color = '#f59e0b'; }
    else if (strength === 3) { label = 'Good'; color = '#0ea5e9'; }
    else { label = 'Strong'; color = '#10b981'; }

    strengthDiv.innerHTML = `
      <div style="display:flex;gap:4px;margin-bottom:3px;">
        ${[1,2,3,4].map(n => `<div style="flex:1;height:4px;border-radius:2px;background:${n<=strength?color:'#e2e8f0'};transition:all 0.3s;"></div>`).join('')}
      </div>
      <span style="color:${color};">${label} password</span>`;
  });
}

/* ================================================
   11. TOGGLE PASSWORD VISIBILITY
   ================================================ */
function togglePass(inputId, btn) {
  const input = document.getElementById(inputId);
  const icon = btn.querySelector('i');
  if (!input || !icon) return;

  if (input.type === 'password') {
    input.type = 'text';
    icon.className = 'bi bi-eye-slash';
  } else {
    input.type = 'password';
    icon.className = 'bi bi-eye';
  }
}

/* ================================================
   12. NEWSLETTER SUBSCRIPTION
   ================================================ */
function subscribeNewsletter() {
  const emailInput = document.getElementById('newsletterEmail');
  const formDiv = document.getElementById('newsletterForm');
  const successDiv = document.getElementById('newsletterSuccess');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailInput) return;

  if (!emailRegex.test(emailInput.value.trim())) {
    showToast('<i class="bi bi-exclamation-circle me-2 text-warning"></i>Please enter a valid email address!');
    emailInput.focus();
    return;
  }

  // Show success state
  if (formDiv) formDiv.style.display = 'none';
  if (successDiv) successDiv.style.display = 'block';
  showToast(`<i class="bi bi-check-circle-fill me-2 text-success"></i>Subscribed! Check your inbox.`);
}

/* ================================================
   13. NAVBAR SCROLL EFFECT & ACTIVE LINKS
   ================================================ */
function initNavbarScroll() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Highlight active nav link based on scroll position
function initNavActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ================================================
   14. SCROLL TO TOP BUTTON
   ================================================ */
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ================================================
   15. TOAST NOTIFICATION
   ================================================ */
function showToast(message) {
  const toastEl = document.getElementById('toastNotif');
  const toastMsg = document.getElementById('toastMsg');

  if (!toastEl || !toastMsg) return;

  toastMsg.innerHTML = message;

  // Use Bootstrap Toast API
  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toast.show();
}

/* ================================================
   16. SMOOTH SCROLL for anchor links
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height offset
      const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });

      // Close mobile navbar if open
      const navCollapse = document.getElementById('navMenu');
      if (navCollapse && navCollapse.classList.contains('show')) {
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler) toggler.click();
      }
    }
  });
});

/* ================================================
   17. HOVER ANIMATION STAGGER for cards
   ================================================ */
function addCardAnimations() {
  const cards = document.querySelectorAll('.medicine-card, .tip-card, .testimonial-card');
  cards.forEach((card, i) => {
    card.style.animationDelay = `${i * 0.06}s`;
  });
}

// Reinitialise animations after DOM updates
const observer = new MutationObserver(addCardAnimations);
const medicineGrid = document.getElementById('medicineGrid');
if (medicineGrid) {
  observer.observe(medicineGrid, { childList: true });
}
