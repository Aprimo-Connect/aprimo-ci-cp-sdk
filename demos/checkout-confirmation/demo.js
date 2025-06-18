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

    const orderItems = document.getElementById("order-items");
    const orderTotal = document.getElementById("order-total");
    const trackingInfo = document.getElementById("tracking-info");

    // Sample order data
    const order = {
        orderId: "ORD123456",
        items: [
            {
                productCode: "PROD001",
                name: "Professional Headphones",
                unitPrice: 299.99,
                quantity: 1
            },
            {
                productCode: "PROD002",
                name: "Sport Earbuds",
                unitPrice: 149.99,
                quantity: 2
            }
        ]
    };

    // Calculate total
    const total = order.items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
    orderTotal.textContent = total.toFixed(2);

    // Display order items
    order.items.forEach(item => {
        const itemElement = document.createElement("div");
        itemElement.className = "order-item";
        itemElement.innerHTML = `
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.unitPrice * item.quantity).toFixed(2)}</span>
        `;
        orderItems.appendChild(itemElement);
    });

    // Track checkout
    globalThis.Aprimo.tracking.sendTrackingRequest({
        actionType: "checkout",
        details: {
            orderId: order.orderId,
            checkoutItems: order.items.map(item => ({
                productCode: item.productCode,
                unitPrice: item.unitPrice,
                quantity: item.quantity
            }))
        }
    });

    // Update tracking info display
    trackingInfo.innerHTML = `
        <h3>Checkout Tracked</h3>
        <p>Order ID: ${order.orderId}</p>
        <p>Total Amount: $${total.toFixed(2)}</p>
        <p>Number of Items: ${order.items.length}</p>
    `;
}); 