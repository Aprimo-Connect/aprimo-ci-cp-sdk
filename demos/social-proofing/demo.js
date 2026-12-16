// The API returns structured data (metric / quantity / timeframe), not display copy,
// so the wording is built client-side.
const TIMEFRAME_COPY = { RIGHT_NOW: "right now", HOUR: "in the last hour", TODAY: "today" };

function formatSocialProofingMessage({ metric, quantity, timeframe }) {
  const when = TIMEFRAME_COPY[timeframe] ? ` ${TIMEFRAME_COPY[timeframe]}` : "";
  switch (metric) {
    case "VIEWS":
      return `${quantity} people viewed this${when}`;
    case "ADDS":
      return `${quantity} people added this to their basket${when}`;
    case "PURCHASES":
      return `${quantity} people bought this${when}`;
    case "STOCK":
      return `Only ${quantity} left in stock`;
    default:
      return "";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Aprimo SDK
  // A stubResponse is wired in here so this demo can be opened as a static
  // HTML file and render social proofing messaging without a live API.
  globalThis.Aprimo.core.init({
    api: "https://your-environment-name.aprimo.com/ci",
    debug: true,
    requestDetails: {
      responseControls: {
        includeMissions: true,
      },
      sendRequestInterval: 5000,
    },
    // Each product below demonstrates a different social proofing metric
    // (VIEWS, ADDS, PURCHASES, STOCK) so this demo shows an example of all four.
    stubResponse: {
      status: 200,
      personalisation: [
        {
          personalisationId: 0,
          personalisationType: "socialproofing",
          results: [
            {
              id: "PROD001",
              views: [{ metric: "VIEWS", timeframe: "TODAY", quantity: 42 }],
              messages: [{ metric: "VIEWS", timeframe: "TODAY", quantity: 42, score: 3.2 }],
            },
            {
              id: "PROD002",
              adds: [{ metric: "ADDS", timeframe: "TODAY", quantity: 6 }],
              messages: [{ metric: "ADDS", timeframe: "TODAY", quantity: 6, score: 0.7 }],
            },
            {
              id: "PROD003",
              purchases: [{ metric: "PURCHASES", timeframe: "HOUR", quantity: 3 }],
              messages: [{ metric: "PURCHASES", timeframe: "HOUR", quantity: 3, score: 1.1 }],
            },
            {
              id: "PROD004",
              stock: [
                { metric: "STOCK", variant: "SMALL", quantity: 2 },
                { metric: "STOCK", variant: "LARGE", quantity: 1 },
              ],
              totalStock: 3,
              messages: [{ metric: "STOCK", quantity: 3, score: 0 }],
            },
          ],
        },
      ],
    },
  });

  // Sample product data - one product per social proofing metric (VIEWS/ADDS/PURCHASES/STOCK)
  const products = [
    {
      id: "PROD001",
      name: "Professional Headphones",
      price: 299.99,
      image: "../img/professional.jpg",
      category: "headphones",
    },
    {
      id: "PROD002",
      name: "Sport Earbuds",
      price: 149.99,
      image: "../img/earbuds.jpg",
      category: "earbuds",
    },
    {
      id: "PROD003",
      name: "Casual Headphones",
      price: 199.99,
      image: "../img/headphones.jpg",
      category: "headphones",
    },
    {
      id: "PROD004",
      name: "Wireless Speaker",
      price: 89.99,
      // No speaker image asset exists in public_release/demos/img/ (only
      // professional.jpg, earbuds.jpg, headphones.jpg) - reusing headphones.jpg
      // rather than referencing a file that doesn't exist.
      image: "../img/headphones.jpg",
      category: "speakers",
    },
  ];

  // Create product cards
  const productsList = document.getElementById("products-list");
  products.forEach((product) => {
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

  // Get social proofing messaging for the listed products
  const productCodes = products.map((p) => p.id);
  globalThis.Aprimo.personalisation.getSocialProofing({
    productCodes,
    callback: (err, response) => {
      if (err) {
        console.error("Error getting social proofing data:", err);
        return;
      }

      response.forEach((productTrend) => {
        const productElement = productsList.querySelector(`[data-id="${productTrend.id}"]`);
        const topMessage = productTrend.messages?.[0];

        if (productElement && topMessage) {
          const messageElement = document.createElement("p");
          messageElement.className = "social-proofing-message";
          messageElement.textContent = formatSocialProofingMessage(topMessage);
          productElement.appendChild(messageElement);
        }
      });
    },
  });
});
