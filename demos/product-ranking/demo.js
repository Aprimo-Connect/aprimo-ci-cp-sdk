document.addEventListener("DOMContentLoaded", () => {
    // Initialize Aprimo SDK
    globalThis.Aprimo.core.init({
        api: "https://your-environment-name.aprimo.com/ci",
        debug: true,
        requestDetails: {
            responseControls: {
                includeMissions: true,
            },
            sendRequestInterval: 5000,
        },
    });

    // Sample product data
    const products = [
        {
            id: "PROD001",
            name: "Professional Headphones",
            price: 299.99,
            image: "../img/professional.jpg",
            category: "headphones"
        },
        {
            id: "PROD002",
            name: "Sport Earbuds",
            price: 149.99,
            image: "../img/earbuds.jpg",
            category: "earbuds"
        },
        {
            id: "PROD003",
            name: "Casual Headphones",
            price: 199.99,
            image: "../img/headphones.jpg",
            category: "headphones"
        }
    ];

    // Create product cards
    const productsList = document.getElementById("products-list");
    products.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.dataset.id = product.id;
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${product.price}</p>
        `;
        productsList.appendChild(card);
    });

    // Rank products
    const productCodes = products.map(p => p.id);
    globalThis.Aprimo.personalisation.rankProducts({
        productCodes,
        callback: (err, response) => {
            if (err) {
                console.error("Error ranking products:", err);
                return;
            }

            const rankedProducts = response.sort((a, b) => b.score - a.score);
            rankedProducts.forEach(product => {
                const productElement = productsList.querySelector(`[data-id="${product.id}"]`);
                if (productElement) {
                    productsList.appendChild(productElement);
                }
            });
        }
    });
}); 