
/* =========================================
   THE COZY CAKE CO.
   COMPLETE WEBSITE JAVASCRIPT
========================================= */


/* =========================================
   1. PRODUCT CATALOGUE
========================================= */

const PRODUCTS = [

    /* BROWNIES */

    {
        id: "original-brownie",
        name: "Original Brownie",
        category: "brownies",
        price: 35,
        image: "images/classic.jpg",
        description: "A rich, fudgy chocolate brownie with a deliciously soft centre.",
        extraDescription: "A timeless chocolate favourite, freshly baked."
    },
    {
        id: "mm-brownie",
        name: "M&M Brownie",
        category: "brownies",
        price: 40,
        image: "images/mm.jpg",
        description: "A delicious chocolate brownie topped with colourful M&M chocolates.",
        extraDescription: "A fun and indulgent chocolate treat."
    },
    {
        id: "oreo-brownie",
        name: "Oreo Brownie",
        category: "brownies",
        price: 40,
        image: "images/oreo.jpg",
        description: "A fudgy chocolate brownie loaded with crunchy Oreo pieces.",
        extraDescription: "The perfect combination of chocolate and cookies."
    },
    {
        id: "kitkat-brownie",
        name: "KitKat Brownie",
        category: "brownies",
        price: 40,
        image: "images/kk.jpg",
        description: "A rich chocolate brownie topped with crunchy KitKat pieces.",
        extraDescription: "Made for serious chocolate lovers."
    },
    {
        id: "nutella-brownie",
        name: "Nutella Brownie",
        category: "brownies",
        price: 45,
        image: "images/nutella.jpg",
        description: "A decadent chocolate brownie finished with delicious Nutella.",
        extraDescription: "Rich, chocolatey and irresistibly indulgent."
    },
    {
        id: "biscoff-brownie",
        name: "Biscoff Brownie",
        category: "brownies",
        price: 45,
        image: "images/biscoff.jpg",
        description: "A fudgy chocolate brownie topped with creamy Biscoff spread.",
        extraDescription: "A delicious caramelised biscuit and chocolate combination."
    },
    {
        id: "kinder-brownie",
        name: "Kinder Brownie",
        category: "brownies",
        price: 45,
        image: "images/kinder.jpg",
        description: "A chocolate brownie topped with delicious Kinder chocolate.",
        extraDescription: "A creamy chocolate treat for every occasion."
    },
    {
        id: "caramel-brownie",
        name: "Caramel Brownie",
        category: "brownies",
        price: 40,
        image: "images/cara.jpg",
        description: "A rich chocolate brownie finished with sweet caramel.",
        extraDescription: "A delicious balance of chocolate and caramel."
    },


    /* CUPCAKES */

    {
        id: "chocolate-cupcake",
        name: "Chocolate Cupcake",
        category: "cupcakes",
        price: 28,
        image: "images/choc.jpg",
        description: "A soft chocolate cupcake with delicious chocolate frosting.",
        extraDescription: "Freshly baked and beautifully finished."
    },
    {
        id: "red-velvet-cupcake",
        name: "Red Velvet Cupcake",
        category: "cupcakes",
        price: 30,
        image: "images/red.jpg",
        description: "A soft red velvet cupcake with smooth cream cheese frosting.",
        extraDescription: "A classic favourite with a luxurious finish."
    },
    {
        id: "caramel-cupcake",
        name: "Caramel Cupcake",
        category: "cupcakes",
        price: 30,
        image: "images/caracup.jpg",
        description: "A delicious cupcake topped with creamy caramel frosting.",
        extraDescription: "Perfect for anyone who loves caramel."
    },
    {
        id: "strawberry-cupcake",
        name: "Strawberry Cupcake",
        category: "cupcakes",
        price: 30,
        image: "images/straw.jpg",
        description: "A soft cupcake with sweet strawberry frosting.",
        extraDescription: "A pretty and fruity little treat."
    },
    {
        id: "funfetti-cupcake",
        name: "Funfetti Cupcake",
        category: "cupcakes",
        price: 28,
        image: "images/fun.jpg",
        description: "A fluffy vanilla cupcake filled with colourful sprinkles.",
        extraDescription: "A little celebration in every bite."
    },


    /* CUPCAKE BOUQUETS */

    {
        id: "bouquet-1",
        name: "The Pink Rose Bouquet",
        category: "cupcakes",
        price: 180,
        image: "images/bouquet1.jpg",
        description: "A beautifully arranged cupcake bouquet, perfect for gifting.",
        extraDescription: "A sweet and thoughtful gift for every occasion."
    },
    {
        id: "bouquet-2",
        name: "The Blush Bouquet",
        category: "cupcakes",
        price: 220,
        image: "images/bouquet2.jpg",
        description: "A beautifully arranged cupcake bouquet, perfect for gifting.",
        extraDescription: "A sweet and thoughtful gift for every occasion."
    },
    {
        id: "bouquet-3",
        name: "The Sweet Romance Bouquet",
        category: "cupcakes",
        price: 250,
        image: "images/bouquet3.jpg",
        description: "A beautifully arranged cupcake bouquet, perfect for gifting.",
        extraDescription: "A sweet and thoughtful gift for every occasion."
    },
    {
        id: "bouquet-4",
        name: "The Elegant Bloom Bouquet",
        category: "cupcakes",
        price: 280,
        image: "images/bouquet4.jpg",
        description: "A beautifully arranged cupcake bouquet, perfect for gifting.",
        extraDescription: "A sweet and thoughtful gift for every occasion."
    },
    {
        id: "bouquet-5",
        name: "The Grand Celebration Bouque",
        category: "cupcakes",
        price: 320,
        image: "images/bouquet5.jpg",
        description: "A beautifully arranged cupcake bouquet, perfect for gifting.",
        extraDescription: "A sweet and thoughtful gift for every occasion."
    },


    /* COOKIES */

    {
        id: "chocolate-chip-cookie",
        name: "Chocolate Chip Cookie",
        category: "cookies",
        price: 25,
        image: "images/ccc.jpg",
        description: "A freshly baked golden cookie filled with chocolate chips.",
        extraDescription: "Crisp around the edges and deliciously soft inside."
    },
    {
        id: "christmas-tree-cookie",
        name: "Christmas Tree Cookie",
        category: "cookies",
        collection: "christmas",
        price: 30,
        image: "images/tree.jpg",
        description: "A festive Christmas tree cookie, beautifully decorated.",
        extraDescription: "A sweet addition to your Christmas celebrations."
    },
    {
        id: "gingerbread-cookie",
        name: "Gingerbread Cookie",
        category: "cookies",
        collection: "christmas",
        price: 30,
        image: "images/gin.jpg",
        description: "A festive gingerbread cookie with warming seasonal spices.",
        extraDescription: "A Christmas classic, freshly baked."
    },
    {
        id: "snowman-cookie",
        name: "Snowman Cookie",
        category: "cookies",
        collection: "christmas",
        price: 30,
        image: "images/snow.jpg",
        description: "A delightful snowman-shaped Christmas cookie.",
        extraDescription: "A lovely festive treat for the whole family."
    },
    {
        id: "candy-cane-cookie",
        name: "Candy Cane Cookie",
        category: "cookies",
        collection: "christmas",
        price: 30,
        image: "images/cane.jpg",
        description: "A festive candy cane-inspired cookie, decorated for Christmas.",
        extraDescription: "A little Christmas sweetness in every bite."
    },


    /* CAKES */

    {
        id: "carrot-cake",
        name: "Carrot Cake",
        category: "cakes",
        price: 320,
        image: "images/cc.jpg",
        description: "A moist and delicious carrot cake with smooth cream cheese frosting.",
        extraDescription: "A classic cake made for sharing."
    },
    {
        id: "cookies-and-cream-cake",
        name: "Cookies & Cream Cake",
        category: "cakes",
        price: 350,
        image: "images/cnc.jpg",
        description: "A delicious cake inspired by the classic cookies and cream combination.",
        extraDescription: "A chocolate cookie lover's dream."
    },
    {
        id: "strawberries-and-cream-cake",
        name: "Strawberries & Cream Cake",
        category: "cakes",
        price: 380,
        image: "images/snc.jpg",
        description: "A beautiful cake with delicate strawberry and cream flavours.",
        extraDescription: "A lovely choice for birthdays and special celebrations."
    },
    {
        id: "lemon-cake",
        name: "Lemon Cake",
        category: "cakes",
        price: 300,
        image: "images/lemon.jpg",
        description: "A soft and fluffy lemon cake with a refreshing citrus flavour.",
        extraDescription: "Light, bright and delicious."
    },
    {
        id: "red-velvet-cake",
        name: "Red Velvet Cake",
        category: "cakes",
        price: 380,
        image: "images/redvelvet.jpg",
        description: "A classic red velvet cake with rich flavour and smooth cream cheese frosting.",
        extraDescription: "An elegant centrepiece for any celebration."
    },


    /* DESSERTS */

    {
        id: "tiramisu",
        name: "Tiramisu",
        category: "cakes",
        price: 80,
        image: "images/tiramisu.jpg",
        description: "A delicious Italian-inspired dessert with layers of coffee-soaked sponge and creamy filling.",
        extraDescription: "A classic dessert for coffee and cream lovers."
    },
    {
        id: "cheesecake",
        name: "Cheesecake",
        category: "cakes",
        price: 75,
        image: "images/cheesecake.jpg",
        description: "A smooth and creamy cheesecake with a delicious biscuit base.",
        extraDescription: "A timeless dessert made for sweet moments."
    },
    {
        id: "creme-brulee",
        name: "Crème Brûlée",
        category: "cakes",
        price: 65,
        image: "images/creme.jpg",
        description: "A silky vanilla custard dessert finished with a delicate caramelised sugar topping.",
        extraDescription: "An elegant French-inspired dessert."
    }

];


/* =========================================
   2. STORAGE
========================================= */

const CART_KEY = "cozyCakeCart";
const WISHLIST_KEY = "cozyCakeWishlist";

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
        return [];
    }
}

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
    } catch {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateHeaderCounts();
}

function saveWishlist(wishlist) {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    updateHeaderCounts();
}


/* =========================================
   3. HEADER COUNTS
========================================= */

function updateHeaderCounts() {

    const cart = getCart();
    const wishlist = getWishlist();

    const cartCount = cart.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = cartCount;
    });

    document.querySelectorAll(".wishlist-count").forEach(element => {
        element.textContent = wishlist.length;
    });

}


/* =========================================
   4. ADD TO CART
========================================= */

function addToCart(product, quantity = 1, options = {}) {

    if (!product || !product.id) return;

    if (product.price === null || Number(product.price) <= 0) {
        alert("Please contact us on WhatsApp to enquire about the price of this product.");
        return;
    }

    const cart = getCart();
    const optionKey = JSON.stringify(options);

    const existing = cart.find(item =>
        item.id === product.id &&
        JSON.stringify(item.options || {}) === optionKey
    );

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image,
            quantity: quantity,
            options: options
        });
    }

    saveCart(cart);

    alert(`${product.name} added to your cart!`);

}


/* =========================================
   5. PRODUCT CARD LABELS
========================================= */

function getCategoryLabel(category) {

    const labels = {
        brownies: "Brownies",
        cupcakes: "Cupcakes",
        cookies: "Cookies",
        cakes: "Cakes"
    };

    return labels[category] || "Shop All";

}


/* =========================================
   6. PRODUCT CARDS
========================================= */

function createProductCard(product, categoryOverride = null) {

    const card = document.createElement("article");
    card.className = "product-card";

    const priceText =
        product.price !== null && Number(product.price) > 0
            ? `R${Number(product.price).toFixed(2)}`
            : "Price on request";

    const categoryLabel = categoryOverride ||
        getCategoryLabel(product.category);

    card.innerHTML = `
        <a href="product.html?id=${encodeURIComponent(product.id)}"
           class="product-card-image">

            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

        </a>

        <div class="product-card-info">

            <p class="product-card-category">
                ${categoryLabel}
            </p>

            <h3>${product.name}</h3>

            <p class="product-card-price">
                ${priceText}
            </p>

            <div class="product-card-actions">

                <a href="product.html?id=${encodeURIComponent(product.id)}"
                   class="product-view-button">
                    View Product
                </a>

                <button type="button"
                        class="product-wishlist-button"
                        aria-label="Add to wishlist">
                    ♡
                </button>

            </div>

        </div>
    `;

    const wishlistButton = card.querySelector(
        ".product-wishlist-button"
    );

    function updateWishlistButton() {

        const saved = getWishlist().some(
            item => item.id === product.id
        );

        wishlistButton.textContent = saved ? "♥" : "♡";

        wishlistButton.setAttribute(
            "aria-pressed",
            saved ? "true" : "false"
        );

    }

    wishlistButton.addEventListener("click", () => {
        toggleWishlist(product);
        updateWishlistButton();
    });

    updateWishlistButton();

    return card;

}


/* =========================================
   7. WISHLIST
========================================= */

function toggleWishlist(product) {

    let wishlist = getWishlist();

    const exists = wishlist.some(item => item.id === product.id);

    if (exists) {

        wishlist = wishlist.filter(item => item.id !== product.id);

    } else {

        wishlist.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image
        });

    }

    saveWishlist(wishlist);

}

function renderWishlist() {

    const grid = document.getElementById("wishlistGrid");
    const empty = document.getElementById("emptyWishlist");

    if (!grid) return;

    const wishlist = getWishlist();

    grid.innerHTML = "";

    if (!wishlist.length) {
        if (empty) empty.style.display = "block";
        return;
    }

    if (empty) empty.style.display = "none";

    wishlist.forEach(item => {

        const product = PRODUCTS.find(
            product => product.id === item.id
        ) || item;

        const card = createProductCard(product);

        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.className = "wishlist-remove-button";
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {

            saveWishlist(
                getWishlist().filter(
                    saved => saved.id !== item.id
                )
            );

            renderWishlist();

        });

        card.querySelector(".product-card-info")
            .appendChild(removeButton);

        grid.appendChild(card);

    });

}


/* =========================================
   8. SHOP PAGE
========================================= */

const SHOP_CATEGORIES = {
    all: {
        title: "Shop All",
        description: "Explore all our freshly baked favourites."
    },
    cupcakes: {
        title: "Cupcakes",
        description: "Beautifully made cupcakes for every occasion."
    },
    brownies: {
        title: "Brownies",
        description: "Rich, indulgent chocolate brownies."
    },
    cookies: {
        title: "Cookies",
        description: "Delicious cookies made for every occasion."
    },
    cakes: {
        title: "Cakes",
        description: "Beautiful cakes and desserts for your special moments."
    }
};

function renderShop(products = PRODUCTS) {

    const grid = document.getElementById("productGrid");
    const empty = document.getElementById("noProducts");
    const count = document.getElementById("productCount");

    if (!grid) return;

    grid.innerHTML = "";

    if (count) {
        count.textContent =
            `${products.length} ${products.length === 1 ? "product" : "products"}`;
    }

    if (!products.length) {

        if (empty) {
            empty.style.display = "block";
            empty.textContent =
                "No products found. Please try another search.";
        }

        return;
    }

    if (empty) empty.style.display = "none";

    products.forEach(product => {
        grid.appendChild(createProductCard(product));
    });

}

function initialiseShop() {

    const grid = document.getElementById("productGrid");

    if (!grid) return;

    const search = document.getElementById("productSearch");
    const sort = document.getElementById("productSort");
    const heading = document.getElementById("activeShopCategory");
    const clearButton = document.getElementById("clearProductSearch");

    const params = new URLSearchParams(window.location.search);

    let selectedCategory = (
        params.get("category") || "all"
    ).toLowerCase();

    if (!SHOP_CATEGORIES[selectedCategory]) {
        selectedCategory = "all";
    }

    const categoryInfo = SHOP_CATEGORIES[selectedCategory];

    if (heading) {
        heading.textContent = categoryInfo.title;
    }

    function update() {

        let filtered = [...PRODUCTS];

        /* CATEGORY FILTER */

        if (selectedCategory !== "all") {

            filtered = filtered.filter(product =>
                product.category === selectedCategory
            );

        }

        /* SEARCH FILTER */

        const searchTerm = search
            ? search.value.toLowerCase().trim()
            : "";

        if (searchTerm) {

            filtered = filtered.filter(product =>
                product.name.toLowerCase().includes(searchTerm) ||
                getCategoryLabel(product.category)
                    .toLowerCase()
                    .includes(searchTerm)
            );

        }

        /* SORTING */

        if (sort) {

            if (sort.value === "low-high") {

                filtered.sort((a, b) =>
                    (a.price ?? Infinity) - (b.price ?? Infinity)
                );

            }

            if (sort.value === "high-low") {

                filtered.sort((a, b) =>
                    (b.price ?? -Infinity) - (a.price ?? -Infinity)
                );

            }

            if (sort.value === "az" || sort.value === "name") {

                filtered.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );

            }

        }

        renderShop(filtered);

    }

    search?.addEventListener("input", update);

    sort?.addEventListener("change", update);

    clearButton?.addEventListener("click", () => {

        if (search) {
            search.value = "";
        }

        update();

    });

    update();

}


/* =========================================
   9. CATEGORY PAGE
   TEMPORARY COMPATIBILITY
========================================= */

const CATEGORY_INFO = {

    cupcakes: {
        title: "Cupcakes",
        description: "Beautifully made cupcakes for every occasion."
    },

    brownies: {
        title: "Brownies",
        description: "Rich, indulgent chocolate brownies."
    },

    cookies: {
        title: "Cookies",
        description: "Delicious cookies made with love."
    },

    cakes: {
        title: "Cakes",
        description: "Beautiful cakes and desserts for your special moments."
    }

};

function initialiseCategoryPage() {

    const grid = document.getElementById("categoryProductGrid");

    if (!grid) return;

    const params = new URLSearchParams(window.location.search);

    const category = (
        params.get("category") || "cupcakes"
    ).toLowerCase();

    const info = CATEGORY_INFO[category];

    const title = document.getElementById("categoryTitle");
    const description = document.getElementById("categoryDescription");
    const sort = document.getElementById("categorySort");
    const empty = document.getElementById("categoryNoProducts");
    const count = document.getElementById("productCount");

    if (title) {
        title.textContent = info ? info.title : "Category Not Found";
    }

    if (description) {
        description.textContent = info
            ? info.description
            : "Please return to the shop and choose a category.";
    }

    function update() {

        let filtered = info
            ? PRODUCTS.filter(product => product.category === category)
            : [];

        if (sort?.value === "low-high") {
            filtered.sort((a, b) =>
                (a.price ?? Infinity) - (b.price ?? Infinity)
            );
        }

        if (sort?.value === "high-low") {
            filtered.sort((a, b) =>
                (b.price ?? -Infinity) - (a.price ?? -Infinity)
            );
        }

        if (sort?.value === "name" || sort?.value === "az") {
            filtered.sort((a, b) =>
                a.name.localeCompare(b.name)
            );
        }

        grid.innerHTML = "";

        if (count) {
            count.textContent =
                `${filtered.length} ${filtered.length === 1 ? "product" : "products"}`;
        }

        if (!filtered.length) {

            if (empty) {
                empty.hidden = false;
                empty.style.display = "block";
                empty.textContent =
                    "Our products will be appearing here soon. Please check back!";
            }

            return;
        }

        if (empty) {
            empty.hidden = true;
            empty.style.display = "none";
        }

        filtered.forEach(product => {
            grid.appendChild(createProductCard(product));
        });

    }

    sort?.addEventListener("change", update);

    update();

}


/* =========================================
   10. PRODUCT DETAILS PAGE
========================================= */

function initialiseProductPage() {

    const image = document.getElementById("productImage");

    if (!image) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const product = PRODUCTS.find(item => item.id === id);

    if (!product) {

        const name = document.getElementById("productName");

        if (name) {
            name.textContent = "Product coming soon";
        }

        return;
    }

    const category = document.getElementById("productCategory");
    const name = document.getElementById("productName");
    const price = document.getElementById("productPrice");
    const description = document.getElementById("productDescription");
    const extra = document.getElementById("productExtraDescription");

    image.src = product.image;
    image.alt = product.name;

    if (category) {
        category.textContent = getCategoryLabel(product.category);
    }

    if (name) name.textContent = product.name;

    if (price) {
        price.textContent =
            product.price !== null && Number(product.price) > 0
                ? `R${Number(product.price).toFixed(2)}`
                : "Price on request";
    }

    if (description) {
        description.textContent = product.description || "";
    }

    if (extra) {
        extra.textContent = product.extraDescription || "";
    }

    const quantityInput = document.getElementById("productQuantity");
    const minus = document.getElementById("quantityMinus");
    const plus = document.getElementById("quantityPlus");

    minus?.addEventListener("click", () => {

        const current = Number(quantityInput?.value || 1);

        if (quantityInput) {
            quantityInput.value = Math.max(1, current - 1);
        }

    });

    plus?.addEventListener("click", () => {

        const current = Number(quantityInput?.value || 1);

        if (quantityInput) {
            quantityInput.value = current + 1;
        }

    });

    document.getElementById("addToCartButton")
        ?.addEventListener("click", () => {

            if (product.price === null || Number(product.price) <= 0) {

                const message =
                    `Hello Cozy Cake Co.! I would like to enquire about the price of ${product.name}.`;

                window.location.href =
                    "https://wa.me/27845810500?text=" +
                    encodeURIComponent(message);

                return;
            }

            const quantity = Math.max(
                1,
                Number(quantityInput?.value || 1)
            );

            addToCart(product, quantity);

        });

    const wishlistButton =
        document.getElementById("addToWishlistButton");

    wishlistButton?.addEventListener("click", () => {

        toggleWishlist(product);

        const saved = getWishlist().some(
            item => item.id === product.id
        );

        wishlistButton.textContent =
            saved ? "♥ Added to Wishlist" : "♡ Add to Wishlist";

    });

}


/* =========================================
   11. CART PAGE
========================================= */

function renderCart() {

    const container = document.getElementById("cartItems");
    const empty = document.getElementById("emptyCart");

    if (!container) return;

    const cart = getCart();

    container.innerHTML = "";

    if (!cart.length) {

        if (empty) empty.style.display = "block";

        updateCartTotals();

        return;
    }

    if (empty) empty.style.display = "none";

    cart.forEach(item => {

        const row = document.createElement("div");

        row.className = "cart-item";

        const optionsText = item.options
            ? Object.entries(item.options)
                .map(([key, value]) => `${key}: ${value}`)
                .join(" | ")
            : "";

        row.innerHTML = `
            <img src="${item.image || ""}"
                 alt="${item.name}">

            <div class="cart-item-info">

                <h3>${item.name}</h3>

                <p>${optionsText}</p>

                <p>R${Number(item.price).toFixed(2)}</p>

                <div class="cart-quantity">

                    <button type="button" class="cart-minus">−</button>

                    <span>${item.quantity}</span>

                    <button type="button" class="cart-plus">+</button>

                </div>

                <button type="button" class="cart-remove">
                    Remove
                </button>

            </div>

            <strong>
                R${(item.price * item.quantity).toFixed(2)}
            </strong>
        `;

        row.querySelector(".cart-minus").addEventListener("click", () => {
            changeCartQuantity(item, -1);
        });

        row.querySelector(".cart-plus").addEventListener("click", () => {
            changeCartQuantity(item, 1);
        });

        row.querySelector(".cart-remove").addEventListener("click", () => {
            removeFromCart(item);
        });

        container.appendChild(row);

    });

    updateCartTotals();

}

function changeCartQuantity(item, amount) {

    const cart = getCart();

    const found = cart.find(cartItem =>
        cartItem.id === item.id &&
        JSON.stringify(cartItem.options || {}) ===
        JSON.stringify(item.options || {})
    );

    if (!found) return;

    found.quantity += amount;

    if (found.quantity <= 0) {
        saveCart(cart.filter(cartItem => cartItem !== found));
    } else {
        saveCart(cart);
    }

    renderCart();

}

function removeFromCart(item) {

    const cart = getCart().filter(cartItem =>
        !(
            cartItem.id === item.id &&
            JSON.stringify(cartItem.options || {}) ===
            JSON.stringify(item.options || {})
        )
    );

    saveCart(cart);

    renderCart();

}

function updateCartTotals() {

    const cart = getCart();

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const subtotalElement = document.getElementById("cartSubtotal");
    const deliveryElement = document.getElementById("cartDelivery");
    const totalElement = document.getElementById("cartTotal");

    if (subtotalElement) {
        subtotalElement.textContent = `R${subtotal.toFixed(2)}`;
    }

    if (deliveryElement) {
        deliveryElement.textContent = "To be confirmed";
    }

    if (totalElement) {
        totalElement.textContent = `R${subtotal.toFixed(2)}`;
    }

}



/* =========================================
   12. WHATSAPP CHECKOUT
========================================= */

function initialiseWhatsAppCheckout() {

    const button = document.getElementById("whatsappCheckout");
    const orderType = document.getElementById("orderType");
    const addressSection = document.getElementById("deliveryAddressSection");
    const addressInput = document.getElementById("deliveryAddress");

    if (!button) return;

    /* SHOW OR HIDE DELIVERY ADDRESS */

    orderType?.addEventListener("change", () => {

        const isDelivery = orderType.value === "Delivery";

        if (addressSection) {
            addressSection.hidden = !isDelivery;
        }

        if (addressInput) {
            addressInput.required = isDelivery;

            if (!isDelivery) {
                addressInput.value = "";
            }
        }

    });

    /* WHATSAPP CHECKOUT */

    button.addEventListener("click", () => {

        const cart = getCart();

        if (!cart.length) {
            alert("Your shopping bag is empty!");
            return;
        }

        const customerName =
            document.getElementById("customerName")?.value.trim();

        const customerContact =
            document.getElementById("customerContact")?.value.trim();

        const selectedOrderType = orderType?.value;

        const deliveryAddress =
            addressInput?.value.trim();

        const orderNotes =
            document.getElementById("orderNotes")?.value.trim();

        /* VALIDATE CUSTOMER DETAILS */

        if (!customerName || !customerContact || !selectedOrderType) {
            alert("Please enter your name, WhatsApp number and choose delivery or collection.");
            return;
        }

        if (!/^[0-9+\s()-]{7,20}$/.test(customerContact)) {
            alert("Please enter a valid contact number.");
            return;
        }

        if (selectedOrderType === "Delivery" && !deliveryAddress) {
            alert("Please enter your delivery address.");
            return;
        }

        /* VALIDATE CART */

        const invalidItem = cart.some(item =>
            !Number.isFinite(Number(item.price)) ||
            Number(item.price) <= 0 ||
            !Number.isInteger(Number(item.quantity)) ||
            Number(item.quantity) < 1
        );

        if (invalidItem) {
            alert("There is an invalid item in your shopping bag. Please review your cart.");
            return;
        }

        /* CALCULATE SUBTOTAL */

        const subtotal = cart.reduce(
            (total, item) =>
                total + Number(item.price) * Number(item.quantity),
            0
        );

        /* BUILD WHATSAPP MESSAGE */

        let message = `Hello The Cozy Cake Co.! I would like to place an order.

CUSTOMER DETAILS
Name: ${customerName}
Contact: ${customerContact}

ORDER TYPE
${selectedOrderType}`;

        if (selectedOrderType === "Delivery") {
            message += `\nDelivery address: ${deliveryAddress}`;
        }

        message += `

ORDER DETAILS
`;

        cart.forEach(item => {

            message += `
${item.name}
Quantity: ${item.quantity}
Unit price: R${Number(item.price).toFixed(2)}
Item total: R${(Number(item.price) * Number(item.quantity)).toFixed(2)}
`;

            if (item.options && Object.keys(item.options).length) {

                Object.entries(item.options).forEach(([key, value]) => {
                    message += `${key}: ${value}\n`;
                });

            }

        });

        message += `
ORDER SUMMARY
Subtotal: R${subtotal.toFixed(2)}
Delivery fee: ${selectedOrderType === "Delivery" ? "To be confirmed" : "Collection"}
Total before delivery: R${subtotal.toFixed(2)}

Additional notes:
${orderNotes || "None"}

Please confirm availability, final total and payment details. Thank you!`;

        const url =
            "https://wa.me/27845810500?text=" +
            encodeURIComponent(message);

        window.open(url, "_system");

    });

}


/* =========================================
   13. CUSTOM ORDER FORM
========================================= */

function initialiseCustomOrderForm() {

    const form = document.getElementById("customOrderForm");

    if (!form) return;

    form.addEventListener("submit", event => {

        event.preventDefault();

        const formData = new FormData(form);

        const customerName = formData.get("customerName");
        const customerContact = formData.get("customerContact");
        const orderType = formData.get("orderType");
        const eventDate = formData.get("eventDate");
        const budget = formData.get("budget");
        const details = formData.get("orderDetails");

        if (!customerName || !customerContact || !orderType || !details) {
            alert("Please complete all required fields.");
            return;
        }

        let message = `Hello Cozy Cake Co.! I would like to enquire about a custom order.

Name: ${customerName}
Contact: ${customerContact}
Order type: ${orderType}
Event date: ${eventDate || "Not specified"}
Budget: ${budget || "Not specified"}

Order details:
${details}`;

        const url =
            "https://wa.me/27845810500?text=" +
            encodeURIComponent(message);

        window.location.href = url;

    });

}


/* =========================================
   14. 3D SHOP OUR FAVOURITES CAROUSEL
========================================= */

const circleSlides = document.querySelectorAll(".circle-slide");
const circlePrev = document.querySelector(".circle-arrow.prev");
const circleNext = document.querySelector(".circle-arrow.next");
const circleTrack = document.querySelector(".circle-track");
const circleCarousel = document.querySelector(".circle-carousel");

let circleActive = 0;
let circleTimer;
let pointerStartX = 0;
let isDragging = false;

function updateCircleCarousel() {

    const total = circleSlides.length;

    if (!total) return;

    const mobile = window.innerWidth <= 600;
    const spacing = mobile ? 115 : 155;

    circleSlides.forEach((slide, index) => {

        let offset = index - circleActive;

        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const distance = Math.abs(offset);

        slide.style.transform = `
            translateX(${offset * spacing}px)
            translateZ(${-distance * 100}px)
            rotateY(${offset * -25}deg)
            scale(${1 - distance * 0.16})
        `;

        slide.style.opacity = distance > 2 ? "0" : "1";
        slide.style.zIndex = 10 - distance;
        slide.style.visibility = distance > 2 ? "hidden" : "visible";
        slide.style.pointerEvents = distance > 2 ? "none" : "auto";

        slide.setAttribute(
            "aria-current",
            index === circleActive ? "true" : "false"
        );

    });

}

function nextCircle() {

    if (!circleSlides.length) return;

    circleActive = (circleActive + 1) % circleSlides.length;

    updateCircleCarousel();

}

function prevCircle() {

    if (!circleSlides.length) return;

    circleActive =
        (circleActive - 1 + circleSlides.length) %
        circleSlides.length;

    updateCircleCarousel();

}

circleNext?.addEventListener("click", () => {
    nextCircle();
    restartCircleAutoplay();
});

circlePrev?.addEventListener("click", () => {
    prevCircle();
    restartCircleAutoplay();
});

circleSlides.forEach((slide, index) => {

    slide.addEventListener("click", () => {

        if (index !== circleActive) {
            circleActive = index;
            updateCircleCarousel();
            restartCircleAutoplay();
        }

    });

});

function startCircleAutoplay() {

    stopCircleAutoplay();

    if (!circleSlides.length) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    circleTimer = setInterval(nextCircle, 4500);

}

function stopCircleAutoplay() {
    clearInterval(circleTimer);
}

function restartCircleAutoplay() {
    stopCircleAutoplay();
    startCircleAutoplay();
}

circleCarousel?.addEventListener("mouseenter", stopCircleAutoplay);
circleCarousel?.addEventListener("mouseleave", startCircleAutoplay);

circleCarousel?.addEventListener("focusin", stopCircleAutoplay);
circleCarousel?.addEventListener("focusout", startCircleAutoplay);

circleTrack?.addEventListener("pointerdown", event => {
    pointerStartX = event.clientX;
    isDragging = true;
});

circleTrack?.addEventListener("pointerup", event => {

    if (!isDragging) return;

    const distance = pointerStartX - event.clientX;

    if (distance > 45) {
        nextCircle();
        restartCircleAutoplay();
    }

    if (distance < -45) {
        prevCircle();
        restartCircleAutoplay();
    }

    isDragging = false;

});

circleTrack?.addEventListener("pointercancel", () => {
    isDragging = false;
});

window.addEventListener("resize", updateCircleCarousel);

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
        stopCircleAutoplay();
    } else {
        startCircleAutoplay();
    }

});

if (circleSlides.length) {
    updateCircleCarousel();
    startCircleAutoplay();
}


/* =========================================
   15. BESTSELLING BOUQUETS CAROUSEL
========================================= */

const bouquetTrack = document.querySelector(".bouquet-track");
const bouquetPrev = document.querySelector(".bouquet-arrow.prev");
const bouquetNext = document.querySelector(".bouquet-arrow.next");

function scrollBouquets(direction) {

    if (!bouquetTrack) return;

    const slide = bouquetTrack.querySelector(".bouquet-slide");

    if (!slide) return;

    const slideWidth = slide.getBoundingClientRect().width;

    const gap = parseFloat(
        getComputedStyle(bouquetTrack).gap
    ) || 20;

    bouquetTrack.scrollBy({
        left: direction * (slideWidth + gap),
        behavior: "smooth"
    });

}

bouquetPrev?.addEventListener("click", () => {
    scrollBouquets(-1);
});

bouquetNext?.addEventListener("click", () => {
    scrollBouquets(1);
});

document.querySelectorAll(".bouquet-slide").forEach(slide => {

    slide.setAttribute("tabindex", "0");

    slide.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            slide.click();
        }

    });

});


/* =========================================
   16. SAY IT WITH BROWNIES
========================================= */

const brownieMessagePreview =
    document.getElementById("brownieMessagePreview");

const customBrownieMessage =
    document.getElementById("customBrownieMessage");

const brownieTotal =
    document.getElementById("brownieTotal");


/* BROWNIE BOX PRICES */

const BROWNIE_BOX_PRICES = {
    "6 Brownies": 180,
    "9 Brownies": 255,
    "12 Brownies": 330
};

const brownieSelections = {
    message: "Happy Birthday",
    size: "6 Brownies",
    price: BROWNIE_BOX_PRICES["6 Brownies"]
};


/* PRESET MESSAGES */

document.querySelectorAll(".message-choice").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".message-choice")
            .forEach(item => item.classList.remove("selected"));

        button.classList.add("selected");

        if (customBrownieMessage) {
            customBrownieMessage.value = "";
        }

        brownieSelections.message = button.dataset.message || "";

        updateBrowniePreview();

    });

});


/* CUSTOM MESSAGE */

customBrownieMessage?.addEventListener("input", () => {

    document.querySelectorAll(".message-choice")
        .forEach(item => item.classList.remove("selected"));

    brownieSelections.message = customBrownieMessage.value;

    updateBrowniePreview();

});


/* BOX SIZE */

document.querySelectorAll(".size-option").forEach(button => {

    const size = button.dataset.size;

    if (BROWNIE_BOX_PRICES[size] !== undefined) {
        button.dataset.price = BROWNIE_BOX_PRICES[size];
    }

    button.addEventListener("click", () => {

        document.querySelectorAll(".size-option").forEach(option => {
            option.classList.remove("active");
        });

        button.classList.add("active");

        brownieSelections.size = button.dataset.size;

        brownieSelections.price =
            BROWNIE_BOX_PRICES[brownieSelections.size] || 0;

        const brownieImage =
            document.getElementById("brownieBoxImage");

        const brownieImages = {
            "6 Brownies": "images/brownie6.jpg",
            "9 Brownies": "images/brownie9.jpg",
            "12 Brownies": "images/brownie12.jpg"
        };

        if (brownieImage) {
            brownieImage.src = brownieImages[brownieSelections.size];
            brownieImage.alt = `${brownieSelections.size} gift box`;
        }

        updateBrownieTotal();

    });

});


/* LIVE BROWNIE LETTERING */

function updateBrowniePreview() {

    if (!brownieMessagePreview) return;

    const message = brownieSelections.message.trim();

    brownieMessagePreview.textContent =
        message || "Your message here";

    brownieMessagePreview.style.fontSize = "16px";
    brownieMessagePreview.style.textAlign = "center";

}


/* UPDATE PRICE */

function updateBrownieTotal() {

    if (!brownieTotal) return;

    brownieTotal.textContent =
        "R" + brownieSelections.price.toFixed(2);

}


/* ADD BROWNIES TO CART */

document.getElementById("brownieAddToCart")
    ?.addEventListener("click", () => {

        if (!brownieSelections.message.trim()) {
            alert("Please enter a message for your brownies.");
            return;
        }

        if (brownieSelections.price <= 0) {
            alert("Please select a valid brownie box size.");
            return;
        }

        const brownieProduct = {
            id: "custom-brownie-box",
            name: "Say It With Brownies",
            price: brownieSelections.price,
            image: document.getElementById("brownieBoxImage")?.src || ""
        };

        addToCart(brownieProduct, 1, {
            Message: brownieSelections.message,
            Box: brownieSelections.size
        });

    });


/* INITIALISE BROWNIE CUSTOMIZER */

const defaultBrownieSize =
    document.querySelector('.size-option[data-size="6 Brownies"]') ||
    document.querySelector(".size-option");

if (defaultBrownieSize) {

    document.querySelectorAll(".size-option").forEach(option => {
        option.classList.remove("active");
    });

    defaultBrownieSize.classList.add("active");

    brownieSelections.size = defaultBrownieSize.dataset.size;

    brownieSelections.price =
        BROWNIE_BOX_PRICES[brownieSelections.size] || 0;

    const brownieImage =
        document.getElementById("brownieBoxImage");

    const brownieImages = {
        "6 Brownies": "images/brownie6.jpg",
        "9 Brownies": "images/brownie9.jpg",
        "12 Brownies": "images/brownie12.jpg"
    };

    if (brownieImage) {
        brownieImage.src = brownieImages[brownieSelections.size];
        brownieImage.alt = `${brownieSelections.size} gift box`;
    }

}

updateBrowniePreview();
updateBrownieTotal();


/* =========================================
   17. START WEBSITE FEATURES
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    initialiseShop();
    initialiseCategoryPage();
    initialiseProductPage();

    renderCart();
    renderWishlist();

    initialiseWhatsAppCheckout();
    initialiseCustomOrderForm();

    updateHeaderCounts();

});
