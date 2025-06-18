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
    const pendingRequests = new Map();

    // Check tracking status periodically
    setInterval(() => {
        pendingRequests.forEach((element, url) => {
            const request = globalThis.Aprimo.requests.find(r => 
                r.details.assetUrl === url && r.requestSent
            );
            if (request) {
                element.classList.add("sent");
                element.innerHTML = `
                    <div>Sent: ${url}</div>
                `;
                pendingRequests.delete(url);
            }
        });
    }, 1000);

    // Track asset impressions when they become visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const assetUrl = entry.target.src;

                // Add tracking request
                globalThis.Aprimo.tracking.addTrackingRequest({
                    actionType: "impression",
                    details: {
                        assetUrl: assetUrl
                    }
                });

                // Update tracking info display
                const requestElement = document.createElement("div");
                requestElement.className = "tracking-request";
                requestElement.innerHTML = `
                    <div>Queued: ${assetUrl}</div>
                `;
                trackingInfo.appendChild(requestElement);
                pendingRequests.set(assetUrl, requestElement);

                // Stop observing after tracking
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.5 // Trigger when 50% of the asset is visible
    });

    // Start observing all images
    document.querySelectorAll('img').forEach(img => {
        observer.observe(img);
    });
}); 