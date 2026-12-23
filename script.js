
const products = [
    {
        id: 1,
        name: "iPhone 16",
        price: 75000,
        image: "https://placehold.co/200x150?text=iPhone"
    },
    {
        id: 2,
        name: "Laptop",
        price: 55000,
        image: "https://placehold.co/200x150?text=Laptop"
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000,
        image: "https://placehold.co/200x150?text=Headphones"
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 3000,
        image: "https://placehold.co/200x150?text=Watch"
    }
];

let cart = [];

const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

// Display products
function displayProducts(items) {

    productContainer.innerHTML = "";

    items.forEach(product => {

        productContainer.innerHTML += `
            <div class="product">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

// Add product to cart
function addToCart(id) {

    const product = products.find(p => p.id === id);

    cart.push(product);

    updateCart();
}

// Update cart
function updateCart() {

    document.getElementById("cartCount").innerText =
        cart.length;

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    } else {
        cartItems.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <span>${item.name} - ₹${item.price}</span>
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </div>
        `).join("");
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    document.getElementById("totalPrice").innerText = total;
}

// Remove product
function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}

// Search products
document.getElementById("searchInput")
    .addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const filteredProducts = products.filter(product =>
            product.name.toLowerCase().includes(searchValue)
        );

        displayProducts(filteredProducts);
    });

// Initial display
displayProducts(products);
updateCart();
