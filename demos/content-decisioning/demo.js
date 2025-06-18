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

    const heroBanner = document.getElementById("hero-banner");

    // Request content selection
    globalThis.Aprimo.personalisation.sendPersonalisationRequest({
        personalisationType: "recommendation",
        details: {
            type: "asset",
            quantity: 1,
            context: "eb2634c5cc9941a89ce9b26200230a7c"
        },
        callback: (err, response) => {
            if (err) {
                console.error("Error getting content recommendation:", err);
                return;
            }

            if (response[0]) {
                const asset = response[0];
                
                // Create and display the selected content
                const img = document.createElement("img");
                img.src = asset.image;
                img.alt = asset.altText || "Recommended content";
                heroBanner.appendChild(img);

                // Track asset impression
                globalThis.Aprimo.tracking.addTrackingRequest({
                    actionType: "impression",
                    details: {
                        assetUrl: asset.image,
                        assetId: asset.code,
                        slotId: "eb2634c5cc9941a89ce9b26200230a7c"
                    }
                });
            }
        } 
    });
}); 