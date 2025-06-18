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

    const article = document.getElementById("blog-post");
    const trackingInfo = document.getElementById("tracking-info");

    // Track article view
    globalThis.Aprimo.tracking.sendTrackingRequest({
        actionType: "article",
        details: {
            articleCode: article.dataset.articleCode
        }
    });

    // Update tracking info display
    trackingInfo.innerHTML = `
        <h3>Article View Tracked</h3>
        <p>Article Code: ${article.dataset.articleCode}</p>
    `;
}); 