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

    const dynamicContent = document.getElementById("dynamic-content");

    // Define UI options
    const options = [
        {
            id: "PROD001",
            type: "PRODUCT",
            callback: () => {
                const banner = document.createElement("div");
                banner.className = "promo-banner";
                banner.innerHTML = `
                    <h3>Featured Product</h3>
                    <p>Professional Headphones - $299.99</p>
                    <a href="/products/PROD001">View Details</a>
                `;
                dynamicContent.appendChild(banner);
                return banner;
            }
        },
        {
            id: "headphones",
            type: "CATEGORY",
            callback: () => {
                const banner = document.createElement("div");
                banner.className = "promo-banner";
                banner.innerHTML = `
                    <h3>Headphones Collection</h3>
                    <p>Browse our premium selection of headphones</p>
                    <a href="/products/headphones">Shop Now</a>
                `;
                dynamicContent.appendChild(banner);
                return banner;
            }
        }
    ];

    // Rank UI options
    globalThis.Aprimo.personalisation.rankUIOptions({
        options
    });
}); 