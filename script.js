/* ==========================================
   KHAZANA-E-BALTISTAN — WEBSITE SETTINGS
   Update business contact details here only.
========================================== */

const BUSINESS = {
  name: "Khazana-e-Baltistan (خزانۂ بلتستان)",
  whatsappNumber: "923165766204", // Country code + number, digits only
  phoneNumber: "+923432937838",
  location: "Rawalpindi, Pakistan"
};

/* ==========================================
   PRODUCT CATALOGUE
   Keep image paths matched to your images folder.
   Set available: false when a product is not being offered.
========================================== */

const products = [
  {
    id: 1,
    name: "American Almonds",
    category: "Almonds",
    image: "images/american-almonds.png",
    description: "American almonds. Contact us to confirm the current stock and price.",
    available: true
  },
  {
    id: 2,
    name: "Afghani Almonds",
    category: "Almonds",
    image: "images/afghani-almonds.png",
    description: "Afghani almonds. Contact us to confirm the current stock and price.",
    available: true
  },
  {
    id: 3,
    name: "Kagzi Almonds",
    category: "Almonds",
    image: "images/kagzi-almonds.png",
    description: "Thin-shell Kagzi almonds. Contact us to confirm the current stock and price.",
    available: true
  },
  {
    id: 5,
    name: "Walnuts in Shell",
    category: "Walnuts",
    image: "images/walnuts-in-shell.png",
    description: "Whole walnuts in their shells. Contact us to confirm the current stock and price.",
    available: true
  },
  {
    id: 6,
    name: "Dried Mulberries",
    category: "Dry Fruits",
    image: "images/Mulbery.jpg",
    description: "Dried mulberries. Contact us to confirm the current stock and price.",
    available: true
  },
  {
    id: 7,
    name: "Walnuts without Shell",
    category: "Walnuts",
    image: "images/walnuts.png",
    description: "Walnut kernels without the shell. Contact us to confirm the current stock and price.",
    available: true
  },
  {
    id: 8,
    name: "Natural Honey",
    category: "Honey",
    image: "images/honey.jpg",
    description: "Honey available by enquiry. Contact us to confirm details and current stock.",
    available: true
  },
  {
    id: 9,
    name: "Dried Apricots",
    category: "Dry Fruits",
    image: "images/dried-apricots.jpg",
    description: "Dried apricots. Contact us to confirm the current stock and price.",
    available: true
  },
  {
    id: 10,
    name: "Dried Cherries",
    category: "Dry Fruits",
    image: "images/Dry cherry.jpg",
    description: "Dried cherries. Contact us to confirm the current stock and price.",
    available: true
  }
];

/* ==========================================
   ELEMENTS AND STATE
========================================== */

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");
const categoryFilters = document.getElementById("categoryFilters");

let activeCategory = "All";

/* ==========================================
   WHATSAPP HELPERS
========================================== */

function isValidWhatsAppNumber(number) {
  return /^\d{10,15}$/.test(number);
}

function openWhatsApp(message) {
  if (!isValidWhatsAppNumber(BUSINESS.whatsappNumber)) {
    alert("Please check the WhatsApp number in the BUSINESS settings at the top of script.js.");
    return;
  }

  const url = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/* ==========================================
   CATEGORY FILTERS
========================================== */

function renderCategoryFilters() {
  const categories = ["All", ...new Set(products.map(product => product.category))];
  categoryFilters.replaceChildren();

  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-button${category === activeCategory ? " active" : ""}`;
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === activeCategory));

    button.addEventListener("click", () => {
      activeCategory = category;
      renderCategoryFilters();
      filterAndDisplayProducts();
    });

    categoryFilters.appendChild(button);
  });
}

/* ==========================================
   PRODUCT CARDS
========================================== */

function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const imageWrap = document.createElement("div");
  imageWrap.className = "product-image";

  const badge = document.createElement("span");
  badge.className = "availability-badge";
  badge.textContent = product.available ? "Ask about availability" : "Currently unavailable";
  imageWrap.appendChild(badge);

  const image = document.createElement("img");
  image.src = product.image;
  image.alt = `${product.name} — Khazana-e-Baltistan`;
  image.loading = "lazy";
  image.decoding = "async";

  image.addEventListener("error", () => {
    image.remove();
    const fallback = document.createElement("div");
    fallback.className = "image-fallback";
    fallback.textContent = "🌰";
    fallback.setAttribute("aria-label", `${product.name} image is not available`);
    imageWrap.appendChild(fallback);
  }, { once: true });

  imageWrap.appendChild(image);

  const info = document.createElement("div");
  info.className = "product-info";

  const category = document.createElement("span");
  category.className = "category-label";
  category.textContent = product.category;

  const title = document.createElement("h3");
  title.textContent = product.name;

  const description = document.createElement("p");
  description.className = "product-description";
  description.textContent = product.description;

  const price = document.createElement("p");
  price.className = "product-price";
  price.textContent = "Price confirmed on enquiry";

  const order = document.createElement("div");
  order.className = "product-order";

  const label = document.createElement("label");
  label.htmlFor = `quantity-${product.id}`;
  label.textContent = "Your required quantity (KG)";

  const quantity = document.createElement("input");
  quantity.type = "number";
  quantity.className = "quantity-input";
  quantity.id = `quantity-${product.id}`;
  quantity.min = "0.01";
  quantity.step = "0.01";
  quantity.inputMode = "decimal";
  quantity.placeholder = "e.g. 1.5";
  quantity.value = "1";
  quantity.disabled = !product.available;
  quantity.setAttribute("aria-label", `Quantity in kilograms for ${product.name}`);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "order-button";
  button.dataset.productId = String(product.id);
  button.disabled = !product.available;
  button.textContent = product.available ? "Enquire on WhatsApp →" : "Currently unavailable";

  order.append(label, quantity, button);
  info.append(category, title, description, price, order);
  card.append(imageWrap, info);

  return card;
}

function displayProducts(productList) {
  productGrid.replaceChildren();

  productCount.textContent =
    `${productList.length} ${productList.length === 1 ? "product" : "products"}`;

  noProducts.hidden = productList.length !== 0;

  const cards = productList.map(createProductCard);
  productGrid.append(...cards);
}

/* ==========================================
   SEARCH AND FILTER
========================================== */

function filterAndDisplayProducts() {
  const term = searchInput.value.trim().toLocaleLowerCase();

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      activeCategory === "All" || product.category === activeCategory;

    const searchableText =
      `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase();

    return matchesCategory && searchableText.includes(term);
  });

  displayProducts(filteredProducts);
}

searchInput.addEventListener("input", filterAndDisplayProducts);

/* ==========================================
   CUSTOM KG ORDERING
========================================== */

productGrid.addEventListener("click", event => {
  const button = event.target.closest(".order-button");
  if (!button || button.disabled) return;

  const productId = Number(button.dataset.productId);
  const product = products.find(item => item.id === productId);
  if (!product || !product.available) return;

  const card = button.closest(".product-card");
  const quantityInput = card.querySelector(".quantity-input");
  const rawQuantity = quantityInput.value.trim();
  const quantity = Number(rawQuantity);

  if (!rawQuantity || !Number.isFinite(quantity) || quantity <= 0) {
    alert("Please enter a valid quantity greater than 0 KG.");
    quantityInput.focus();
    return;
  }

  const formattedQuantity = Number(quantity.toFixed(3)).toString();

  const message = [
    `Assalam-o-Alaikum ${BUSINESS.name},`,
    "",
    "I would like to enquire about this product:",
    "",
    `Product: ${product.name}`,
    `Category: ${product.category}`,
    `Requested quantity: ${formattedQuantity} KG`,
    "",
    "Please confirm current availability, price, delivery charges and estimated delivery time.",
    "I will confirm the order after receiving the details."
  ].join("\n");

  openWhatsApp(message);
});

/* ==========================================
   CONTACT LINKS
========================================== */

function setupContactButtons() {
  const enquiryMessage =
    `Assalam-o-Alaikum! I would like to enquire about products at ${BUSINESS.name}.`;

  const whatsappUrl = isValidWhatsAppNumber(BUSINESS.whatsappNumber)
    ? `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`
    : "#";

  [document.getElementById("contactWhatsapp"), document.getElementById("floatingWhatsapp")]
    .forEach(link => {
      if (!link) return;
      link.href = whatsappUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      if (whatsappUrl === "#") {
        link.addEventListener("click", event => {
          event.preventDefault();
          openWhatsApp(enquiryMessage);
        });
      }
    });

  const phoneLink = document.getElementById("contactPhone");
  const cleanPhone = BUSINESS.phoneNumber.replace(/[^\d+]/g, "");

  if (/^\+?\d{10,15}$/.test(cleanPhone)) {
    phoneLink.href = `tel:${cleanPhone}`;
  } else {
    phoneLink.href = "#";
    phoneLink.addEventListener("click", event => {
      event.preventDefault();
      alert("Please check the phone number in the BUSINESS settings at the top of script.js.");
    });
  }

  document.getElementById("businessLocation").textContent = BUSINESS.location;
}

/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

/* ==========================================
   INITIALISE
========================================== */

document.getElementById("currentYear").textContent = new Date().getFullYear();

renderCategoryFilters();
filterAndDisplayProducts();
setupContactButtons();

console.info(`${BUSINESS.name} website is ready.`);
