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

    const trackingInfo = document.getElementById("tracking-info");
    const addToCartButton = document.getElementById("add-to-cart");

    // Product data
    const product = {
        productCode: "PROD001",
        name: "Professional Headphones",
        price: 299.99,
        rrp: 349.99,
        category: "headphones",
        brand: "AudioPro"
    };

    // Track product view
    globalThis.Aprimo.tracking.sendTrackingRequest({
        actionType: "product",
        details: {
            productCode: product.productCode,
            name: product.name,
            price: product.price,
            rrp: product.rrp,
            category: product.category,
            brand: product.brand,
            colour: product.color
        }
    });

    // Update tracking info display for product view
    trackingInfo.innerHTML = `
        <h3>Product View Tracked</h3>
        <ul>
            <li>Product Code: ${product.productCode}</li>
            <li>Name: ${product.name}</li>
            <li>Price: $${product.price}</li>
            <li>Category: ${product.category}</li>
            <li>Brand: ${product.brand}</li>
        </ul>
    `;

    // Track add to cart
    addToCartButton.addEventListener("click", () => {
        globalThis.Aprimo.tracking.sendTrackingRequest({
            actionType: "add",
            details: {
                productCode: product.productCode,
                quantity: 1,
                unitPrice: product.price
            }
        });

        // Update tracking info display for add to cart
        trackingInfo.innerHTML = trackingInfo.innerHTML + `
            <h3>Add to Cart Tracked</h3>
            <ul>
                <li>Product Code: ${product.productCode}</li>
                <li>Quantity: 1</li>
                <li>Unit Price: $${product.price}</li>
            </ul>
        `;
    });
}); 