
const products = [
    {
        id: 1,
        name: "Pink Rose Bouquet",
        category: "Bouquets",
        price: 299,
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
        description: "Beautiful handmade pink flower bouquet."
    },
    {
        id: 2,
        name: "Purple Tulip Bouquet",
        category: "Bouquets",
        price: 349,
        image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600",
        description: "Cute purple tulip flower arrangement."
    },
    {
        id: 3,
        name: "Red Rose Special",
        category: "Flowers",
        price: 199,
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=600",
        description: "A lovely red rose gift."
    },
    {
        id: 4,
        name: "Sunflower Gift",
        category: "Flowers",
        price: 249,
        image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
        description: "Bright and cheerful sunflower gift."
    },
    {
        id: 5,
        name: "Cute Pink Flowers",
        category: "Accessories",
        price: 149,
        image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=600",
        description: "Pretty little handmade flower accessory."
    },
    {
        id: 6,
        name: "Colorful Flower Gift",
        category: "Gifts",
        price: 399,
        image: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600",
        description: "A colorful floral gift for someone special."
    }
];

// Display products
const productList = document.getElementById("product-list");

function displayProducts() {
    if (!productList) return;

    productList.innerHTML = products.map(product => `
        <div class="product-card">

            <div class="product-image">
                <img src="${product.image}"
                     alt="${product.name}"
                     loading="lazy">

                <button class="like-btn"
                    onclick="addToWishlist(${product.id})"
                    aria-label="Add ${product.name} to wishlist">
                    ♡
                </button>
            </div>

            <div class="product-info">
                <span class="category">${product.category}</span>

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <div class="product-bottom">
                    <span class="price">₹${product.price}</span>

                    <button class="add-btn"
                        onclick="addToCart(${product.id})">
                        Add to Cart +
                    </button>
                </div>
            </div>

        </div>
    `).join("");
}

// Wishlist
function addToWishlist(id) {
    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    if (!wishlist.includes(id)) {
        wishlist.push(id);
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        alert("Product added to your wishlist! ❤️");
    } else {
        alert("This product is already in your wishlist!");
    }
}

// Shopping cart
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(id);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product added to your cart! 🛍️");
}

// Start
displayProducts();
