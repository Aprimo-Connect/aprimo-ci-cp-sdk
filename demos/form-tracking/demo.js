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

    const form = document.getElementById("newsletter-form");
    const trackingInfo = document.getElementById("tracking-info");

    // Track form submission
    form.addEventListener("submit", (e) => {

        e.preventDefault();

        // Track conversion
        globalThis.Aprimo.tracking.sendTrackingRequest({
            actionType: "conversion",
            details: {
                conversionType: "newsletter-signup"
            }
        });

        // Update tracking info display
        trackingInfo.innerHTML = `
            <h3>Form Submission Tracked</h3>
            <p>Conversion Type: Newsletter Signup</p>
        `;

        form.reset();

    });
}); 