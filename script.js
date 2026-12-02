
/* =========================================
   KHAZANA-E-BALTISTAN - WEBSITE SETTINGS
========================================= */

const BUSINESS = {
    name: "Khazana-e-Baltistan (خزانۂ بلتستان)",
    whatsappNumber: "923165766204",
    phoneNumber: "+923432937838",
    location: "Rawalpindi, Pakistan"
};

/* =========================================ss
   PRODUCT CATALOGUE
========================================= */

const products = [
    {
        id: 1,
        name: "American Almonds",
        category: "Almonds",
        image: "images/american-almonds.svg",
        description: "American almonds. Ask us to confirm the current stock.",
        available: true
    },
    {
        id: 2,
        name: "Afghani Almonds",
        category: "Almonds",
        image: "images/afghani-almonds.svg",
        description: "Afghani almonds. Ask us to confirm the current stock.",
        available: true
    },
    {
        id: 3,
        name: "Kagzi Almonds",
        category: "Almonds",
        image: "images/kagzi-almonds.svg",
        description: "Thin-shell Kagzi almonds. Ask us to confirm the current stock.",
        available: true
    },
    {
        id: 4,
        name: "Mamra Almonds",
        category: "Almonds",
        image: "images/mamra-almonds.svg",
        description: "Mamra almonds. Ask us to confirm the current stock.",
        available: true
    },
    {
        id: 5,
        name: "Walnuts in Shell",
        category: "Walnuts",
        image: "images/walnuts-in-shell.svg",
        description: "Whole walnuts in their shells.",
        available: true
    },
    {
        id: 6,
        name: "Walnut Kernels",
        category: "Walnuts",
        image: "images/walnut-kernels.svg",
        description: "Walnut kernels without shells.",
        available: true
    },
    {
        id: 7,
        name: "Sweet Apricot Kernels",
        category: "Apricot Seeds",
        image: "images/sweet-apricot-kernels.svg",
        description: "Confirm suitability and food-safety information before sale or consumption.",
        available: true
    },
    {
        id: 8,
        name: "Bitter Apricot Kernels",
        category: "Apricot Seeds",
        image: "images/bitter-apricot-kernels.svg",
        description: "Not ordinary snack food. May contain cyanide-releasing compounds. Do not offer for consumption without appropriate food-safety and regulatory clearance.",
        available: false
    },
    {
        id: 9,
        name: "Dried Apricots",
        category: "Dry Fruits",
        image: "images/dried-apricots.svg",
        description: "Dried apricots. Ask us to confirm the current stock.",
        available: true
    },
    {
        id: 10,
        name: "Raisins",
        category: "Dry Fruits",
        image: "images/raisins.svg",
        description: "Raisins. Ask us to confirm the current stock.",
        available: true
    }
];

/* =========================================
   HTML ELEMENTS
========================================= */

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");
const categoryFilters = document.getElementById("categoryFilters");

let activeCategory = "All";

/* =========================================
   WHATSAPP FUNCTIONS
========================================= */

function validWhatsAppNumber(number) {
    return /^\d{10,15}$/.test(number);
}

function openWhatsApp(message) {
    if (!validWhatsAppNumber(BUSINESS.whatsappNumber)) {
        alert("Please check the WhatsApp number in script.js. Use country code and digits only.");
        return;
    }

    const url = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
}

/* =========================================
   CATEGORY FILTERS
========================================= */

function renderCategoryFilters() {
    const categories = [
        "All",
        ...new Set(products.map(product => product.category))
    ];

    categoryFilters.innerHTML = "";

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

/* =========================================
   DISPLAY PRODUCTS
========================================= */

function displayProducts(productList) {
    productGrid.innerHTML = "";

    productCount.textContent =
        `${productList.length} product${productList.length === 1 ? "" : "s"}`;

    noProducts.hidden = productList.length > 0;

    productList.forEach(product => {
        const card = document.createElement("article");

        card.className = "product-card";

        const availability = product.available
            ? '<span class="availability-badge">Available — confirm stock</span>'
            : '<span class="availability-badge unavailable">Not available to order</span>';

        card.innerHTML = `
            <div class="product-image">
                ${availability}

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </div>

            <div class="product-info">

                <span class="category-label">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-price">
                    Price confirmed before delivery
                </div>

                <div class="product-order">

                    <label for="quantity-${product.id}">
                        Customize your order (KG)
                    </label>

                    <input
                        type="number"
                        class="quantity-select"
                        id="quantity-${product.id}"
                        aria-label="Enter quantity in kilograms for ${product.name}"
                        placeholder="Enter quantity in KG"
                        min="0.01"
                        step="any"
                        value="1"
                        ${product.available ? "" : "disabled"}
                    >

                    <button
                        type="button"
                        class="order-button"
                        data-product-id="${product.id}"
                        ${product.available ? "" : "disabled"}
                    >
                        ${product.available
                            ? "Enquire on WhatsApp →"
                            : "Currently unavailable"}
                    </button>

                </div>
            </div>
        `;

        // Image fallback if the image cannot load
        const image = card.querySelector("img");

        image.addEventListener("error", () => {
            image.alt = `${product.name} image unavailable`;
            image.style.display = "none";

            const fallback = document.createElement("div");

            fallback.className = "image-fallback";
            fallback.textContent = "🌰";
            fallback.style.cssText =
                "height:100%;display:grid;place-items:center;font-size:64px;";

            card.querySelector(".product-image").appendChild(fallback);
        });

        productGrid.appendChild(card);
    });
}

/* =========================================
   SEARCH AND FILTER PRODUCTS
========================================= */

function filterAndDisplayProducts() {
    const term = searchInput.value.trim().toLowerCase();

    const filtered = products.filter(product => {
        const matchesCategory =
            activeCategory === "All" ||
            product.category === activeCategory;

        const searchable =
            `${product.name} ${product.category} ${product.description}`.toLowerCase();

        return matchesCategory && searchable.includes(term);
    });

    displayProducts(filtered);
}

searchInput.addEventListener("input", filterAndDisplayProducts);

/* =========================================
   CUSTOM QUANTITY ORDER SYSTEM
========================================= */

productGrid.addEventListener("click", event => {
    const button = event.target.closest(".order-button");

    if (!button || button.disabled) return;

    const productId = Number(button.dataset.productId);

    const product = products.find(item => item.id === productId);

    if (!product || !product.available) return;

    // Get the custom quantity entered by the customer
    const quantityInput = button
        .closest(".product-card")
        .querySelector(".quantity-select");

    const quantity = Number(quantityInput.value);

    // Validate quantity
    if (
        quantityInput.value.trim() === "" ||
        !Number.isFinite(quantity) ||
        quantity <= 0
    ) {
        alert("Please enter a valid quantity in kilograms.");

        quantityInput.focus();
        return;
    }

    // Format quantity without unnecessary trailing zeros
    const formattedQuantity = Number(quantity.toFixed(3));

    // Prepare WhatsApp message
    const message = [
        `Assalam-o-Alaikum ${BUSINESS.name},`,
        "",
        "I would like to enquire about placing an order.",
        "",
        `Product: ${product.name}`,
        `Category: ${product.category}`,
        `Requested quantity: ${formattedQuantity} KG`,
        "",
        "Please confirm current availability, final price, delivery charges and expected delivery time.",
        "I will confirm the order after receiving the total amount."
    ].join("\n");

    openWhatsApp(message);
});

/* =========================================
   CONTACT BUTTONS
========================================= */

function setupContactButtons() {
    const message =
        `Assalam-o-Alaikum! I would like to enquire about the products at ${BUSINESS.name}.`;

    const whatsappURL =
        `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;

    [
        document.getElementById("contactWhatsapp"),
        document.getElementById("floatingWhatsapp")
    ].forEach(link => {
        if (validWhatsAppNumber(BUSINESS.whatsappNumber)) {
            link.href = whatsappURL;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        } else {
            link.href = "#";

            link.addEventListener("click", event => {
                event.preventDefault();
                openWhatsApp(message);
            });
        }
    });

    const phone = BUSINESS.phoneNumber.replace(/[^\d+]/g, "");

    const phoneLink = document.getElementById("contactPhone");

    if (/^\+?\d{10,15}$/.test(phone)) {
        phoneLink.href = `tel:${phone}`;
    } else {
        phoneLink.href = "#";

        phoneLink.addEventListener("click", event => {
            event.preventDefault();
            alert("Please check the phone number in script.js.");
        });
    }

    document.getElementById("businessLocation").textContent =
        `📍 ${BUSINESS.location}`;
}

/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.textContent = open ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

/* =========================================
   INITIALIZE WEBSITE
========================================= */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();

renderCategoryFilters();
filterAndDisplayProducts();
setupContactButtons();

console.log(`${BUSINESS.name} website loaded.`);
