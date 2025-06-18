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

    // Get all sections
    const sections = document.querySelectorAll('.section');
    const container = document.querySelector('.container');

    // Rank sections
    globalThis.Aprimo.personalisation.rankPageSections({
        sections,
        callback: (response, err) => {
            if (err) {
                console.error("Error ranking sections:", err);
                return;
            }

            const rankedSections = response.sort((a, b) => b.score - a.score);
            rankedSections.forEach(rankedSection => {
                const sectionElement = document.getElementById(rankedSection.section.id);
                if (sectionElement) {
                    container.appendChild(sectionElement);
                }
            });
        }
    });
}); 