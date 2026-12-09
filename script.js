// SmartBuy Product Database

const products = [
    {
        name: "Wireless Headphones",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
        meesho: 799,
        flipkart: 999,
        amazon: 1099,
        rating: 4.3
    },

    {
        name: "Men's Casual Shirt",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
        meesho: 399,
        flipkart: 499,
        amazon: 599,
        rating: 4.2
    },

    {
        name: "Sports Shoes",
        category: "Fashion",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
        meesho: 699,
        flipkart: 899,
        amazon: 999,
        rating: 4.4
    },

    {
        name: "Smart Watch",
        category: "Electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
        meesho: 899,
        flipkart: 1199,
        amazon: 1299,
        rating: 4.1
    },

    {
        name: "Travel Backpack",
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
        meesho: 499,
        flipkart: 699,
        amazon: 799,
        rating: 4.5
    },

    {
        name: "Sunglasses",
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
        meesho: 199,
        flipkart: 299,
        amazon: 399,
        rating: 4.0
    }
];


// Display Products

function displayProducts(productData = products) {

    const productList = document.getElementById("productList");
    const noResults = document.getElementById("noResults");

    productList.innerHTML = "";

    if (productData.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    productData.forEach(product => {

        const prices = [
            product.meesho,
            product.flipkart,
            product.amazon
        ];

        const bestPrice = Math.min(...prices);

        let bestStore = "";

        if (bestPrice === product.meesho) {
            bestStore = "Meesho";
        } else if (bestPrice === product.flipkart) {
            bestStore = "Flipkart";
        } else {
            bestStore = "Amazon";
        }

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <h3>${product.name}</h3>

            <p>Category: ${product.category}</p>

            <p>Rating: ⭐ ${product.rating}</p>

            <p>Meesho: ₹${product.meesho}</p>

            <p>Flipkart: ₹${product.flipkart}</p>

            <p>Amazon: ₹${product.amazon}</p>

            <div class="best-price">
                Best Price: ₹${bestPrice}
            </div>

            <p>Best Deal: ${bestStore}</p>
        `;

        productList.appendChild(card);
    });
}


// Search Products

function searchProducts() {

    const searchText = document
        .getElementById("search")
        .value
        .trim()
        .toLowerCase();

    const filteredProducts = products.filter(product => {

        return (
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText)
        );

    });

    displayProducts(filteredProducts);
}


// Search Button

document
    .getElementById("searchBtn")
    .addEventListener("click", searchProducts);


// Enter Key Search

document
    .getElementById("search")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            searchProducts();
        }

    });


// Show All Products on Page Load

displayProducts();