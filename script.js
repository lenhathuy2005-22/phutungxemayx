const products = [
  {
    id: 1,
    name: "Nhớt Motul Scooter LE 10W40",
    
    categoryName: "Động cơ",
    price: 155000,
    oldPrice: 185000,
    rating: 4.9,
    sold: 1280,
   
   image: "images/motul power.jpg"
  },
  {
    id: 2,
    name: "Bố thắng đĩa trước Honda Vision",
    category: "brake",
    categoryName: "Phanh",
    price: 135000,
    oldPrice: 160000,
    rating: 4.8,
    sold: 824,
  
    image: "images/bothang.jpg"
  },
  {
    id: 3,
    name: "Lốp Michelin City Extra 80/90-14",
    category: "tire",
    categoryName: "Lốp & mâm",
    price: 690000,
    oldPrice: 760000,
    rating: 4.9,
    sold: 442,

    image: "images/lopxe.jpg"
  },
  {
    id: 4,
    name: "Ắc quy GS GTZ5S 12V cho xe tay ga",
    category: "electric",
    categoryName: "Điện xe",
    price: 395000,
    oldPrice: 450000,
    rating: 4.7,
    sold: 531,

    image: "images/acquy.jpg"
  },
  {
    id: 5,
    name: "Bugi NGK CPR8EA-9 chính hãng",
    category: "engine",
    categoryName: "Động cơ",
    price: 85000,
    oldPrice: 99000,
    rating: 4.8,
    sold: 963,
    badge: "Tiết kiệm xăng",
    image: "images/bugi.jpg"
  },
  {
    id: 6,
    name: "Nhông sên dĩa DID cho Wave/Future",
    category: "engine",
    categoryName: "Động cơ",
    price: 430000,
    oldPrice: 490000,
    rating: 4.8,
    sold: 716,

    image: "images/nsd.jpg"
  },
  {
    id: 7,
    name: "Đĩa thắng trước CNC 220mm",
    category: "brake",
    categoryName: "Phanh",
    price: 310000,
    oldPrice: 360000,
    rating: 4.6,
    sold: 289,

    image: "images/dia.jpg"
  },
  {
    id: 8,
    name: "Đèn LED pha xe máy 3 chân",
    category: "electric",
    categoryName: "Điện xe",
    price: 120000,
    oldPrice: 150000,
    rating: 4.7,
    sold: 654,
  
    image: "images/denled.jpg"
  },
  {
    id: 9,
    name: "Lọc gió zin cho Air Blade 125/150",
    category: "engine",
    categoryName: "Động cơ",
    price: 115000,
    oldPrice: 135000,
    rating: 4.8,
    sold: 377,
 
    image: "images/locgio.jpg"
  },
  {
    id: 10,
    name: "Ruột xe máy Cheng Shin 17 inch",
    category: "tire",
    categoryName: "Lốp & mâm",
    price: 78000,
    oldPrice: 95000,
    rating: 4.6,
    sold: 815,

    image: "images/ruotxe.jpg"
  },
  {
    id: 11,
    name: "Còi xe máy 12V âm vang lớn",
    category: "electric",
    categoryName: "Điện xe",
    price: 65000,
    oldPrice: 79000,
    rating: 4.5,
    sold: 410,
    badge: "Gọn nhẹ",
    image: "images/coixe.jpg"
  },
  {
    id: 12,
    name: "Dầu thắng DOT 4 chai 250ml",
    category: "brake",
    categoryName: "Phanh",
    price: 95000,
    oldPrice: 120000,
    rating: 4.7,
    sold: 233,
 
    image: "images/dauthang.jpg"
  }
];

const formatMoney = (value) => new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0
}).format(value);

const state = {
  category: "all",
  search: "",
  sort: "popular",
  cart: JSON.parse(localStorage.getItem("motorparts_cart")) || []
};

const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const cartButton = document.getElementById("cartButton");
const cartDrawer = document.getElementById("cartDrawer");
const closeCart = document.getElementById("closeCart");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartSubtotal = document.getElementById("cartSubtotal");
const shippingFee = document.getElementById("shippingFee");
const cartTotal = document.getElementById("cartTotal");
const clearCartButton = document.getElementById("clearCartButton");
const checkoutButton = document.getElementById("checkoutButton");
const toast = document.getElementById("toast");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const header = document.getElementById("header");
const supportForm = document.getElementById("supportForm");
const formNote = document.getElementById("formNote");

function saveCart() {
  localStorage.setItem("motorparts_cart", JSON.stringify(state.cart));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function getFilteredProducts() {
  const keyword = state.search.trim().toLowerCase();
  let list = products.filter((product) => {
    const matchCategory = state.category === "all" || product.category === state.category;
    const matchKeyword = product.name.toLowerCase().includes(keyword) || product.categoryName.toLowerCase().includes(keyword);
    return matchCategory && matchKeyword;
  });

  if (state.sort === "priceAsc") {
    list = list.sort((a, b) => a.price - b.price);
  } else if (state.sort === "priceDesc") {
    list = list.sort((a, b) => b.price - a.price);
  } else {
    list = list.sort((a, b) => b.sold - a.sold);
  }

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();
  productGrid.innerHTML = list.map((product) => `
    <article class="product-card reveal visible">
      <div class="product-image">
      
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-meta">
          <span>${product.categoryName}</span>
          <span class="rating">★ ${product.rating}</span>
        </div>
        <div class="product-bottom">
          <div>
            <strong class="price">${formatMoney(product.price)}</strong>
            <span class="old-price">${formatMoney(product.oldPrice)}</span>
          </div>
          <button class="add-cart" data-id="${product.id}" aria-label="Thêm ${product.name} vào giỏ">+</button>
        </div>
      </div>
    </article>
  `).join("");

  emptyState.style.display = list.length ? "none" : "block";
}

function getCartTotalQty() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartSubtotal() {
  return state.cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function renderCart() {
  cartCount.textContent = getCartTotalQty();

  if (!state.cart.length) {
    cartItems.innerHTML = `<p class="empty-cart">Giỏ hàng đang trống. Hãy chọn vài phụ tùng cần thiết cho xe của bạn.</p>`;
  } else {
    cartItems.innerHTML = state.cart.map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return "";
      return `
        <article class="cart-item">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <h4>${product.name}</h4>
            <div class="cart-item-row">
              <strong>${formatMoney(product.price)}</strong>
              <button class="remove-item" data-id="${product.id}">Xóa</button>
            </div>
            <div class="cart-item-row">
              <div class="qty-control">
                <button data-action="decrease" data-id="${product.id}">−</button>
                <span>${item.qty}</span>
                <button data-action="increase" data-id="${product.id}">+</button>
              </div>
              <strong>${formatMoney(product.price * item.qty)}</strong>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  const subtotal = getCartSubtotal();
  const shipping = subtotal === 0 || subtotal >= 499000 ? 0 : 30000;
  cartSubtotal.textContent = formatMoney(subtotal);
  shippingFee.textContent = formatMoney(shipping);
  cartTotal.textContent = formatMoney(subtotal + shipping);
  saveCart();
}

function addToCart(productId) {
  const existed = state.cart.find((item) => item.id === productId);
  if (existed) {
    existed.qty += 1;
  } else {
    state.cart.push({ id: productId, qty: 1 });
  }
  renderCart();
  const product = products.find((p) => p.id === productId);
  showToast(`Đã thêm: ${product.name}`);
}

function updateQty(productId, action) {
  const item = state.cart.find((cartItem) => cartItem.id === productId);
  if (!item) return;

  if (action === "increase") item.qty += 1;
  if (action === "decrease") item.qty -= 1;

  if (item.qty <= 0) {
    state.cart = state.cart.filter((cartItem) => cartItem.id !== productId);
  }
  renderCart();
}

function removeCartItem(productId) {
  state.cart = state.cart.filter((item) => item.id !== productId);
  renderCart();
  showToast("Đã xóa sản phẩm khỏi giỏ hàng");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-cart");
  if (!button) return;
  addToCart(Number(button.dataset.id));
});

cartItems.addEventListener("click", (event) => {
  const qtyButton = event.target.closest("[data-action]");
  const removeButton = event.target.closest(".remove-item");

  if (qtyButton) {
    updateQty(Number(qtyButton.dataset.id), qtyButton.dataset.action);
  }

  if (removeButton) {
    removeCartItem(Number(removeButton.dataset.id));
  }
});

document.querySelectorAll(".category-card").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".category-card").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    state.category = button.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", (event) => {
  state.sort = event.target.value;
  renderProducts();
});

cartButton.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartDrawer);
overlay.addEventListener("click", closeCartDrawer);

clearCartButton.addEventListener("click", () => {
  if (!state.cart.length) return;
  state.cart = [];
  renderCart();
  showToast("Đã xóa toàn bộ giỏ hàng");
});

checkoutButton.addEventListener("click", () => {
  if (!state.cart.length) {
    showToast("Giỏ hàng đang trống");
    return;
  }
  showToast("Đặt hàng demo thành công! Shop sẽ liên hệ lại.");
  state.cart = [];
  renderCart();
  closeCartDrawer();
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
  }
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

supportForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const bike = document.getElementById("bikeType").value;
  formNote.textContent = `Cảm ơn ${name}! Shop đã nhận yêu cầu tư vấn cho dòng ${bike}.`;
  supportForm.reset();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

renderProducts();
renderCart();
