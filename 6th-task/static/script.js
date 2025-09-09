const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "/static/images/headphone.jpeg",
    description: "Noise-cancelling over-ear headphones",
    category: "Accessories",
    brand: "SoundPro",
    rating: 4.5,
    stock: 12,
    warranty: "1 Year",
    delivery: "Free Delivery",
    price: 4999
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "/static/images/smartwatch.jpeg",
    description: "Fitness tracker with heart rate monitor",
    category: "Accessories",
    brand: "FitPulse",
    rating: 4.2,
    stock: 8,
    warranty: "6 Months",
    delivery: "Free Delivery",
    price: 6999
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    image: "/static/images/bluethooth.jpeg",
    description: "Portable speaker with deep bass",
    category: "Electronics",
    brand: "BassBoom",
    rating: 4.7,
    stock: 20,
    warranty: "2 Years",
    delivery: "Standard Delivery",
    price: 2999
  },
  {
    id: 4,
    name: "Gaming Mouse",
    image: "/static/images/mouse.jpeg",
    description: "RGB mouse with 6 programmable buttons",
    category: "Accessories",
    brand: "ClickPro",
    rating: 4.3,
    stock: 15,
    warranty: "1 Year",
    delivery: "Free Delivery",
    price: 2499
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    image: "/static/images/mechanical.jpeg",
    description: "Backlit keys with tactile feedback",
    category: "Accessories",
    brand: "KeyMaster",
    rating: 4.6,
    stock: 10,
    warranty: "2 Years",
    delivery: "Standard Delivery",
    price: 5499
  },
  {
    id: 6,
    name: "USB-C Hub",
    image: "/static/images/usb.jpeg",
    description: "Multiport adapter with HDMI and SD card reader",
    category: "Electronics",
    brand: "Portify",
    rating: 4.4,
    stock: 25,
    warranty: "6 Months",
    delivery: "Free Delivery",
    price: 1999
  },
  {
    id: 7,
    name: "Portable SSD",
    image: "/static/images/ssd.jpeg",
    description: "1TB high-speed external SSD",
    category: "Electronics",
    brand: "SpeedDrive",
    rating: 4.8,
    stock: 30,
    warranty: "3 Years",
    delivery: "Free Delivery",
    price: 8999
  },
  {
    id: 8,
    name: "Noise-Isolating Earbuds",
    image: "/static/images/buds.jpeg",
    description: "Compact earbuds with deep bass",
    category: "Accessories",
    brand: "TuneFlex",
    rating: 4.1,
    stock: 18,
    warranty: "1 Year",
    delivery: "Standard Delivery",
    price: 1799
  },
  {
    id: 9,
    name: "Smartphone Stand",
    image: "/static/images/stand.jpeg",
    description: "Adjustable aluminum mobile holder",
    category: "Accessories",
    brand: "HoldMate",
    rating: 4.0,
    stock: 40,
    warranty: "6 Months",
    delivery: "Free Delivery",
    price: 999
  },
  {
    id: 10,
    name: "Webcam HD",
    image: "/static/images/hd.jpeg",
    description: "1080p webcam with built-in microphone",
    category: "Electronics",
    brand: "VisionCam",
    rating: 4.3,
    stock: 22,
    warranty: "1 Year",
    delivery: "Standard Delivery",
    price: 3499
  },
  {
    id: 11,
    name: "Laptop Cooling Pad",
    image: "/static/images/pad.jpeg",
    description: "Silent fan base with adjustable angle",
    category: "Accessories",
    brand: "CoolMate",
    rating: 4.2,
    stock: 16,
    warranty: "1 Year",
    delivery: "Free Delivery",
    price: 2299
  },
  {
    id: 12,
    name: "Wireless Charger",
    image: "/static/images/charger.jpeg",
    description: "Fast charging pad for smartphones",
    category: "Electronics",
    brand: "ChargeX",
    rating: 4.5,
    stock: 20,
    warranty: "6 Months",
    delivery: "Standard Delivery",
    price: 2599
  },
  {
    id: 13,
    name: "Action Camera",
    image: "/static/images/camera.jpeg",
    description: "Waterproof 4K camera with wide lens",
    category: "Electronics",
    brand: "GoShot",
    rating: 4.6,
    stock: 12,
    warranty: "2 Years",
    delivery: "Free Delivery",
    price: 11999
  },
  {
    id: 14,
    name: "Ergonomic Chair",
    image: "/static/images/chair.jpeg",
    description: "Mesh back office chair with lumbar support",
    category: "Accessories",
    brand: "SitWell",
    rating: 4.4,
    stock: 8,
    warranty: "3 Years",
    delivery: "Standard Delivery",
    price: 14999
  },
  {
    id: 15,
    name: "Mini Projector",
    image: "/static/images/projector.jpeg",
    description: "Portable projector with HDMI and USB",
    category: "Electronics",
    brand: "BeamBox",
    rating: 4.3,
    stock: 10,
    warranty: "1 Year",
    delivery: "Free Delivery",
    price: 8999
  },
  {
    id: 16,
    name: "Smart LED Strip",
    image: "/static/images/strip.jpeg",
    description: "RGB light strip with app control",
    category: "Accessories",
    brand: "GlowFlex",
    rating: 4.2,
    stock: 25,
    warranty: "6 Months",
    delivery: "Standard Delivery",
    price: 1499
  },
  {
    id: 17,
    name: "Noise Meter",
    image: "/static/images/meter.jpeg",
    description: "Digital decibel meter for sound monitoring",
    category: "Electronics",
    brand: "SoundCheck",
    rating: 4.1,
    stock: 14,
    warranty: "1 Year",
    delivery: "Free Delivery",
    price: 3499
  },
  {
    id: 18,
    name: "Smart Plug",
    image: "/static/images/plug.jpeg",
    description: "Wi-Fi enabled plug with timer and voice control",
    category: "Electronics",
    brand: "PlugSmart",
    rating: 4.5,
    stock: 30,
    warranty: "2 Years",
    delivery: "Free Delivery",
    price: 1799
  },
  {
    id: 19,
    name: "Cable Organizer",
    image: "/static/images/orgnizer.jpeg",
    description: "Magnetic clips for desk cable management",
    category: "Accessories",
    brand: "TidyTech",
    rating: 4.0,
    stock: 50,
    warranty: "6 Months",
    delivery: "Standard Delivery",
    price: 499
  },
  {
    id: 20,
    name: "Fingerprint Padlock",
    image: "/static/images/padlock.jpeg",
    description: "Biometric lock with USB charging",
    category: "Accessories",
    brand: "SecureLock",
    rating: 4.3,
    stock: 18,
    warranty: "1 Year",
    delivery: "Free Delivery",
    price: 2999
  }
];

let cart = [];

function updateCartCount() {
  const countDisplay = document.getElementById("cart-count") || document.getElementById("cartCount");
  if (countDisplay) countDisplay.textContent = cart.length;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function renderCartItems() {
  const container = document.getElementById("cartItems") || document.getElementById("cart-items-list");
  if (!container) return;
  container.innerHTML = "";

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.className = "flex items-center justify-between border p-2 rounded";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded" />
      <div class="flex-1 ml-2">
        <p class="font-semibold">${item.name}</p>
        <p class="text-sm text-gray-600">Rs ${item.price}</p>
      </div>
      <button onclick="removeFromCart(${index})" class="text-red-500 font-bold">Remove</button>
    `;
    container.appendChild(div);
  });

  const totalDisplay = document.getElementById("cartTotal");
  if (totalDisplay) totalDisplay.textContent = total;
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;
  if (cart.length >= 4) {
    alert("⚠️ Cart limit reached! You can only add up to 4 items.");
    return;
  }
  cart.push(product);
  updateCartCount();
  renderCartItems();
  saveCart();
  alert(`✅ ${product.name} added to cart! (${cart.length}/4 items)`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCartItems();
  updateCartCount();
  saveCart();
}

function buyNow(productId) {
  const product = products.find(p => p.id === productId);
  if (product) {
    cart = [product];
    updateCartCount();
    renderCartItems();
    saveCart();
    openCart();
    alert(`Proceeding to buy: ${product.name}`);
  }
}

function openCheckout() {
  const modal = document.getElementById("checkoutModal");
  if (modal) {
    modal.classList.remove("hidden");
    renderOrderSummary();
  }
}
let currentEditIndex = null;

function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5 ? "½" : "";
  return "★".repeat(fullStars) + halfStar + "☆".repeat(5 - fullStars - (halfStar ? 1 : 0));
}

function applyTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }
}

function get(id) {
  return document.getElementById(id)?.value || "";
}

function renderProducts(products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return console.warn("productGrid not found");
  grid.innerHTML = "";

  if (products.length === 0) {
    grid.innerHTML = `
      <div style="text-align: center; padding: 2rem;">
        <h2 style="color: #ff5252;">😕 No products found</h2>
        <p style="opacity: 0.7;">Try adjusting your search or filter options.</p>
      </div>
    `;
    return;
  }

  products.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}" />
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <span>Rs ${p.price}</span>
        <p>Brand: ${p.brand}</p>
        <p>Rating: ${renderStars(p.rating)}</p>
        <p>Stock: ${p.stock}</p>
        <p>Warranty: ${p.warranty}</p>
        <p>Delivery: ${p.delivery}</p>
        <button onclick='addToCart(${JSON.stringify(p)})'>🛒 Add to Cart</button>
        <button onclick='buyNow(${p.id})' class="buy-now">🛍️ Buy Now</button>
      </div>
    `;
  });
}


function get(id) {
  return document.getElementById(id)?.value || "";
}

function applyTheme() {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }
}
function get(id) {
  const el = document.getElementById(id);
  return el ? el.value : "";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) {
    console.warn("Toast element not found.");
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toast._hideTimeout);
  toast._hideTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}


function fetchProducts() {
  fetch("/api/products")
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      products = Array.isArray(data) ? data : [];
      renderProducts(products);
      showToast("✅ Products loaded successfully.");
    })
    .catch(err => {
      console.warn("Fetch failed:", err);
      showToast("❌ Failed to load products.");
    });
}

// ✅ Product Filter & Sorter
function filterProducts() {
  const keyword = get("searchInput")?.toLowerCase() || "";
  const category = get("categoryFilter") || "";
  const sort = get("priceSort");

  if (!Array.isArray(products)) {
    console.warn("Products data is invalid.");
    return;
  }

  let filtered = products.filter(p =>
    p.name?.toLowerCase().includes(keyword) &&
    (category === "" || p.category === category)
  );

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

let debounceTimer;
function debounceFilter() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(filterProducts, 300);
}

function addToCart(product) {
  cart.push(product);
  renderCart();
  showToast(`${product.name} added to cart successfully! 🛒`);
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  if (!cartItems) {
    console.warn("cartItems element not found in DOM.");
    return;
  }

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    cartItems.innerHTML += `
      <div class="cart-item">
        <strong>${item.name}</strong> - Rs ${item.price}
        <button onclick="openUpdateModal(${index})">✏️ Edit</button>
      </div>
    `;
  });

  const cartPanel = document.getElementById("cartPanel");
  if (cartPanel) cartPanel.classList.remove("hidden");
}

function openUpdateModal(index) {
  currentEditIndex = index;
  const item = cart[index];
  if (!item) {
    alert("Item not found in cart.");
    return;
  }

  document.getElementById("updateName").value = item.name;
  document.getElementById("updatePrice").value = item.price;
  document.getElementById("updateModal").classList.add("show");
}

function closeModal() {
  document.getElementById("updateModal").classList.remove("show");
}

function confirmUpdate() {
  if (currentEditIndex === null || cart[currentEditIndex] === undefined) {
    alert("No item selected for update.");
    return;
  }

  const name = get("updateName");
  const price = parseFloat(get("updatePrice"));

  cart[currentEditIndex].name = name;
  cart[currentEditIndex].price = price;

  closeModal();
  renderCart();
}

function deleteItem() {
  if (currentEditIndex === null || cart[currentEditIndex] === undefined) {
    alert("No item selected for deletion.");
    return;
  }

  const confirmDelete = confirm("Are you sure you want to delete this item?");
  if (!confirmDelete) return;

  cart.splice(currentEditIndex, 1);
  currentEditIndex = null;
  closeModal();
  renderCart();
}

function openCart() {
  const cartPanel = document.getElementById("cartPanel");
  if (cartPanel) {
    cartPanel.classList.remove("hidden");
  } else {
    console.warn("Cart panel not found!");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  fetchProducts();

  const cartIcon = document.getElementById("cartIcon");
  if (cartIcon) {
    cartIcon.addEventListener("click", () => {
      document.querySelector(".bottom-sheet")?.classList.toggle("active");
    });
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      localStorage.setItem("theme", isLight ? "light" : "dark");
    });
  }

  document.getElementById("searchInput")?.addEventListener("input", debounceFilter);
  document.getElementById("categoryFilter")?.addEventListener("change", filterProducts);
  document.getElementById("priceSort")?.addEventListener("change", filterProducts);

  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", e => {
      e.preventDefault();
      const product = {
        name: get("name"),
        description: get("description"),
        category: get("category"),
        brand: get("brand"),
        rating: parseFloat(get("rating")),
        stock: parseInt(get("stock")),
        warranty: get("warranty"),
        delivery: get("delivery"),
        price: parseFloat(get("price")),
        image: get("image")
      };

      fetch("/api/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product)
      })
      .then(res => res.json())
      .then(msg => {
        showToast(msg.message);
        fetchProducts();
      });
    });
  }
});



