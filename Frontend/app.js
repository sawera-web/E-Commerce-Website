
const products = [
    {
        id: 1,
        name: "Crochet Bag",
        price: 1250,
        category: "Bags",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80",
        description: "A beautiful handmade bag for your everyday style."
    },
    {
        id: 2,
        name: "Amigurumi Bear",
        price: 850,
        category: "Toys",
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=600&q=80",
        description: "A cute handmade teddy bear, created with love."
    },
    {
        id: 3,
        name: "Tulip Bouquet",
        price: 950,
        category: "Home Decor",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80",
        description: "A lovely flower bouquet for a special person."
    },
    {
        id: 4,
        name: "Flower Keychain",
        price: 450,
        category: "Keychains",
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80",
        description: "A colourful little accessory for your keys or bag."
    },
    {
        id: 5,
        name: "Crochet Teddy",
        price: 1100,
        category: "Toys",
        image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=600&q=80",
        description: "A soft handmade teddy for gifting."
    },
    {
        id: 6,
        name: "Bucket Hat",
        price: 1100,
        category: "Hair Accessories",
        image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=600&q=80",
        description: "A handmade fashion accessory with a unique look."
    },
    {
        id: 7,
        name: "Coaster Set",
        price: 600,
        category: "Home Decor",
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=600&q=80",
        description: "Handmade coasters to decorate your home."
    },
    {
        id: 8,
        name: "Hair Scrunchies",
        price: 350,
        category: "Hair Accessories",
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
        description: "Cute accessories for your everyday hairstyles."
    }
];

function getSaved(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function formatPrice(price) {
    return "Rs. " + price.toLocaleString("en-PK");
}

function updateCounts() {
    const cart = getSaved("sbCart");
    const wishlist = getSaved("sbWishlist");

    const cartCount = document.getElementById("cartCount");
    const wishCount = document.getElementById("wishCount");

    if (cartCount) {
        cartCount.textContent = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }

    if (wishCount) {
        wishCount.textContent = wishlist.length;
    }
}

function addToCart(id) {
    const product = products.find(item => item.id === Number(id));

    if (!product) return;

    const cart = getSaved("sbCart");
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    saveData("sbCart", cart);
    updateCounts();

    alert(product.name + " added to your cart!");
}

function toggleWishlist(id) {
    id = Number(id);

    const wishlist = getSaved("sbWishlist");
    const index = wishlist.indexOf(id);

    if (index === -1) {
        wishlist.push(id);
        alert("Product added to your wishlist!");
    } else {
        wishlist.splice(index, 1);
    }

    saveData("sbWishlist", wishlist);
    updateCounts();

    renderFeatured();
    renderShop();
    renderWishlist();
}

function productCard(product) {
    const wishlist = getSaved("sbWishlist");
    const isFavourite = wishlist.includes(product.id);

    return `
        <article class="product-card">

            <div class="product-image">

                <a href="product.html?id=${product.id}">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >
                </a>

                <button
                    class="heart-btn ${isFavourite ? "active" : ""}"
                    onclick="toggleWishlist(${product.id})"
                    aria-label="Add to wishlist"
                >
                    <i class="${isFavourite
                        ? "fa-solid"
                        : "fa-regular"} fa-heart"></i>
                </button>

            </div>

            <div class="product-info">

                <a href="product.html?id=${product.id}">
                    <h3>${product.name}</h3>
                </a>

                <div class="product-actions">
                    <p>${formatPrice(product.price)}</p>

                    <button
                        class="add-cart"
                        onclick="addToCart(${product.id})"
                        aria-label="Add to cart"
                    >
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>

            </div>

        </article>
    `;
}

function renderFeatured() {
    const container = document.getElementById("featuredProducts");

    if (!container) return;

    container.innerHTML = products
        .slice(0, 5)
        .map(productCard)
        .join("");
}

function renderShop() {
    const container = document.getElementById("shopProducts");

    if (!container) return;

    const searchInput = document.getElementById("searchInput");
    const categoryInput = document.getElementById("categoryFilter");
    const priceInput = document.getElementById("priceFilter");
    const sortInput = document.getElementById("sortFilter");

    const search = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const category = categoryInput ? categoryInput.value : "All";
    const maxPrice = priceInput ? priceInput.value : "All";
    const sort = sortInput ? sortInput.value : "default";

    let filtered = products.filter(product => {
        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        const matchesCategory =
            category === "All" || product.category === category;

        const matchesPrice =
            maxPrice === "All" || product.price <= Number(maxPrice);

        return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-magnifying-glass"></i>
                <h3>No products found</h3>
                <p>Try another search or category.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map(productCard).join("");
}

function renderWishlist() {
    const container = document.getElementById("wishlistProducts");

    if (!container) return;

    const wishlist = getSaved("sbWishlist");
    const favouriteProducts = products.filter(
        product => wishlist.includes(product.id)
    );

    if (favouriteProducts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-regular fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Save your favourite handmade products here.</p>
                <a class="btn" href="shop.html">Explore Shop</a>
            </div>
        `;
        return;
    }

    container.innerHTML = favouriteProducts.map(productCard).join("");
}

function renderProductDetail() {
    const container = document.getElementById("productDetail");

    if (!container) return;

    const id = Number(new URLSearchParams(location.search).get("id"));
    const product = products.find(item => item.id === id);

    if (!product) {
        container.innerHTML = `
            <div class="empty-state">
                <h2>Product not found</h2>
                <a class="btn" href="shop.html">Back to Shop</a>
            </div>
        `;
        return;
    }

    const isFavourite = getSaved("sbWishlist").includes(product.id);

    container.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <div>
            <p class="eyebrow">${product.category}</p>
            <h1>${product.name}</h1>
            <p class="detail-price">${formatPrice(product.price)}</p>
            <p>${product.description}</p>

            <div class="detail-actions">
                <button class="btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-shopping"></i>
                    Add to Cart
                </button>

                <button class="btn-outline"
                    onclick="toggleWishlist(${product.id})">
                    <i class="${isFavourite
                        ? "fa-solid"
                        : "fa-regular"} fa-heart"></i>
                    Wishlist
                </button>
            </div>
        </div>
    `;
}

function renderCart() {
    const container = document.getElementById("cartItems");

    if (!container) return;

    const cart = getSaved("sbCart");
    let subtotal = 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-cart-shopping"></i>
                <h3>Your cart is empty</h3>
                <a class="btn" href="shop.html">Continue Shopping</a>
            </div>
        `;
    } else {
        container.innerHTML = cart.map(item => {
            const product = products.find(p => p.id === item.id);

            if (!product) return "";

            subtotal += product.price * item.quantity;

            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">

                    <div>
                        <h3>${product.name}</h3>
                        <p>${formatPrice(product.price)}</p>

                        <div class="quantity-controls">
                            <button onclick="changeQuantity(${product.id}, -1)">−</button>
                            <span>${item.quantity}</span>
                            <button onclick="changeQuantity(${product.id}, 1)">+</button>
                        </div>
                    </div>

                    <button class="remove-btn"
                        onclick="removeFromCart(${product.id})"
                        aria-label="Remove item">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `;
        }).join("");
    }

    const subtotalElement = document.getElementById("subtotal");
    const shippingElement = document.getElementById("shipping");
    const totalElement = document.getElementById("total");

    const shipping = subtotal > 0 ? 150 : 0;

    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
    if (shippingElement) shippingElement.textContent = formatPrice(shipping);
    if (totalElement) totalElement.textContent = formatPrice(subtotal + shipping);

    updateCounts();
}

function changeQuantity(id, change) {
    const cart = getSaved("sbCart");
    const item = cart.find(product => product.id === Number(id));

    if (!item) return;

    item.quantity += change;

    const updatedCart = cart.filter(product => product.quantity > 0);

    saveData("sbCart", updatedCart);
    renderCart();
}

function removeFromCart(id) {
    const cart = getSaved("sbCart").filter(
        item => item.id !== Number(id)
    );

    saveData("sbCart", cart);
    renderCart();
}

document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    if (menuButton && nav) {
        menuButton.addEventListener("click", () => {
            nav.classList.toggle("open");
        });
    }

    const searchInput = document.getElementById("searchInput");
    const categoryInput = document.getElementById("categoryFilter");
    const priceInput = document.getElementById("priceFilter");
    const sortInput = document.getElementById("sortFilter");

    [searchInput, categoryInput, priceInput, sortInput].forEach(input => {
        if (input) {
            input.addEventListener("input", renderShop);
            input.addEventListener("change", renderShop);
        }
    });

    renderFeatured();
    renderShop();
    renderWishlist();
    renderProductDetail();
    renderCart();
    updateCounts();
});
