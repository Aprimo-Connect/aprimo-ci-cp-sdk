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

    const recommendationsGrid = document.getElementById("recommendations-grid");

    // Request content recommendations
    globalThis.Aprimo.personalisation.sendPersonalisationRequest({
        personalisationType: "recommendation",
        details: {
            type: "asset",
            quantity: 3,
            context: "f791a12a235f4d249f80b26200202527"
        },
        callback: (err, response) => {
            if (err) {
                console.error("Error getting content recommendations:", err);
                return;
            }

            if (response[0]) {
                const assets = response;
                
                // Create and display the recommended content
                assets.forEach(asset => {
                    const card = document.createElement("div");
                    card.className = "recommendation-card";
                    card.innerHTML = `
                        ${asset.url?`<a href="${asset.url}">`:'<div>'}
                        <img src="${asset.image}" alt="${asset.altText || 'Recommended content'}">
                        ${asset.url?`</a>`:'</div>'}
                        <div class="content">
                            <h3>${asset.title || ''}</h3>
                            <p>${asset.altText || ''}</p>
                        </div>
                    `;
                    recommendationsGrid.appendChild(card);

                    // Track asset impression
                    globalThis.Aprimo.tracking.addTrackingRequest({
                        actionType: "impression",
                        details: {
                            assetUrl: asset.image,
                        }
                    });
                });
            }
        }
    });
}); 