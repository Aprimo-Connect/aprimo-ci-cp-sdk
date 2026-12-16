# Aprimo Content Intelligence SDK Developer Guide

This guide provides an overview of implementing different types of user action tracking using the Aprimo Content Intelligence and Personalization (CIP) SDK. The goal is to help you leverage Aprimo's tracking capabilities for behavior-based personalization, real-time insights, and a deeper understanding of user engagement across your website.

## Quick Start

### Installation

The Aprimo Content Intelligence SDK is divided into three primary modules:

- Core Module: Provides access to user behavioral data from the API responses, such as tags, attributes, and missions.
- Tracking Module: Enables tracking user actions, such as content views, category views, product interactions, etc.
- Personalization Module: Helps you add personalization features such as recommendations, rankings, and social proofing to your website.

The Core Module is required for all installations, and additional modules can be added as needed.

To use the SDK you'll need to include the modules in your HTML:

```html
<head>
  <script src="./core.js" async></script>
  <script src="./tracking.js" async></script>
  <script src="./personalisation.js" async></script>
</head>
```

Or dynamically via JavaScript:

```javascript
const aprimoCore = document.createElement("script");
aprimoCore.setAttribute("src", "./core.js");
document.head.appendChild(aprimoCore);
```

This will create the Aprimo object in the globalThis object and initialise the relevant module so it can be accessed anywhere on your page.

### Initialization

Initialization provides important metadata such as user device information, language, and the current URL to Aprimo. Only the api attribute is mandatory, however, if you do not include items in the responseControls attribute then no data will be returned in the response.

```javascript
globalThis.Aprimo.core.init({
  requestDetails: {
    url: window.location.href,
    language: "en-US",
    currency: "usd",
    device: "desktop",
    operatingSystem: "windows",
    referrer: document.referrer,
    responseControls: {
      includeMissions: true,
    },
    sendRequestInterval: 5000,
  },
  api: "https://example-demo-endpoint.aprimo.com/ci",
  debug: true,
});
```

## Core Module

The Core module provides fundamental functionality and is required for all SDK operations.

### Key Methods

```javascript
// Get mission data and scores
const missions = await globalThis.Aprimo.core.getMissions();

// Get tags and associated scores
const tags = await globalThis.Aprimo.core.getTags();

// Get top segments for current session
const segments = await globalThis.Aprimo.core.getSegmentations();

// Manually send queued requests
await globalThis.Aprimo.core.sendRequests();
```

## Tracking Module

The Tracking module enables comprehensive user behavior tracking across your application.

After you initialize the Aprimo object you can add requests to the tracking module and either send them immediately or group them together and send them in a batch. Requests added will be sent automatically after the request interval has elapsed (set through the `sendRequestInterval` attribute, which defaults to 5 seconds).

Tracking user actions is crucial for understanding how users interact with your site.

### Common Tracking Examples

#### Content Engagement

##### Article or Page View

Track views of articles, landing pages, or blog pages using the article action. If you have an integration into a CMS then the `articleCode` should match the id used in the CMS wherever possible.

```javascript
// Track article view
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "article",
  details: {
    articleCode: "video-best-iems-for-portable-gaming",
  },
});
```

##### Category View

Track when users navigate to category or product listing pages, indicating interest in broader topics or product groupings. If you are using a category integration feed, then the `categoryCode` should match the codes in that feed. If the user has set filters on the category page, the you can use the optional `searchFilters` to send those with the tracking request.

```javascript
// Track category view with filters
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "category",
  details: {
    categoryCode: "headphones",
    searchFilters: [
      {
        type: "brand",
        value: "sony",
      },
    ],
  },
});
```

##### Search

The search action tracks user searches on your site, helping you understand what users are actively looking for.

```javascript
// Track search
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "search",
  details: {
    terms: "focal headphones",
    searchFilters: [
      {
        type: "brand",
        value: "Focal",
      },
    ],
  },
});
```

##### Conversion

Capture when users perform key actions, such as newsletter sign-ups or content downloads. Reporting will aggregate by the values in the `conversionType` field (a checkout action is a conversion action of type 'checkout').

```javascript
// Track conversion
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "conversion",
  details: {
    conversionType: "newsletter-signup",
  },
});
```

#### E-commerce Actions

##### Product Page View

Tracking product page views helps you understand what products are being considered by users. The details object should include the following attributes:

- `productCode`: A unique identifier for the product being viewed.
- `name`: The name of the product.
- `price`: The current sale price of the product.
- `rrp`: The recommended retail price of the product.
- `category` (optional): The category the product belongs to (e.g., "headphones").
- `brand` (optional): The brand of the product.
- `colour` (optional): The color of the product, if applicable.

```javascript
// Track product view
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "product",
  details: {
    productCode: "PROD1234",
    name: "Stellia Headphones",
    price: 2999,
    rrp: 3499,
    category: "headphones",
    brand: "Focal",
    colour: "Black",
  },
});
```

##### Add to Basket

The add-to-basket action captures when users add products to their shopping basket, providing valuable insights into purchase intent. The details object should include the following attributes:

- `productCode`: A unique identifier for the product being added.
- `quantity`: The number of units of the product being added to the basket.
- `unitPrice`: The price per unit of the product.

```javascript
// Track add to cart
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "add",
  details: {
    productCode: "PROD1234",
    quantity: 2,
    unitPrice: 2999,
  },
});
```

##### View Basket

The view basket action captures when users view their shopping basket, indicating that they are considering making a purchase. The details object should include:

- basketItems: An array of items in the user's basket, each containing:
  - productCode: A unique identifier for the product.
  - quantity: The quantity of the product in the basket.
  - unitPrice: The price per unit of the product.

```javascript
// Track basket view
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "basket",
  details: {
    basketItems: [
      {
        productCode: "PROD1234",
        quantity: 2,
        unitPrice: 2999,
      },
    ],
  },
});
```

##### Checkout

The checkout action tracks when users proceed to complete a purchase. This helps to understand user conversion behavior and the success of e-commerce funnels. The details object should include the following attributes:

- `orderId`: A unique identifier for the order.
- `checkoutItems`: An array of products being purchased, each containing:
  - `productCode`: A unique identifier for the product.
  - `unitPrice`: The price per unit of the product.
  - `quantity`: The number of units of the product being purchased.
- `useViewBasket` (optional): If it the checkoutItems are not available when sending this through to Aprimo, then setting this to true will use the data from previous add actions. This defaults to false.

```javascript
// Track checkout
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "checkout",
  details: {
    orderId: "order123",
    checkoutItems: [
      {
        productCode: "9197940179258",
        unitPrice: 2999,
        quantity: 2,
      },
    ],
  },
});
```

#### Asset Impressions

Impression tracking allows you to capture which assets users view on a page, such as banners or videos, and powers the Aprimo Content Intelligence product.

You should add the tracking request only once per asset, and only when it has been viewed by the user. For video content, we recommend tracking it being shown as an impression, rather than when the user engages with the content, which can be mapped to an 'article' action instead.

Wherever possible, you should add in the assetId from Aprimo DAM, and if the asset is being shown in a content slot area, then add in the slotId too. This helps in providing detailed context for the assets and slots involved in the user's journey.

```javascript
// Track asset impression
globalThis.Aprimo.tracking.addTrackingRequest({
  actionType: "impression",
  details: {
    assetUrl: "https://dam.your-cdn.com/image001.jpg",
    assetId: "dam-asset-001",
    slotId: "dam-collection-aaa",
  },
});
```

### Sending Tracking Requests

Requests are automatically sent every 5 seconds (configurable via `sendRequestInterval`).

After queueing actions, use the `sendTrackingRequest()` function to send all queued requests. Here is an example to manually send the queued actions without waiting for the automatic trigger.

```javascript
// Send queued requests
await globalThis.Aprimo.tracking.sendTrackingRequest();
```

Alternatively, you can use sendTrackingRequest() to send a new request along with any queued actions in one call:

```javascript
// Send immediate request with queued requests
await globalThis.Aprimo.tracking.sendTrackingRequest({
  actionType: "add",
  details: {
    productCode: "PROD8345096",
    quantity: 1,
    unitPrice: 12.99,
  },
});
```

## Personalization Module

The Personalization module enables real-time content personalization.

This can be done via Personalization Requests and processing the responses in your code, or by leveraging specific methods in the module and passing callback functions to execute on the results.

### Personalization Requests

#### Content Decisioning Personalization Request

Content Decisioning allows you to dynamically select a single asset (e.g., a banner image or hero image) from a set of variants called a Content Slot. By passing the Content Slot Id and specifying "asset", the Aprimo SDK will return a recommended asset for that slot.

_Example: Requesting a single recommended asset for a banner slot:_

```javascript
// Get single asset recommendation
await globalThis.Aprimo.personalisation.sendPersonalisationRequest({
  personalisationType: "recommendation",
  details: {
    type: "asset",
    quantity: 1,
    context: "hero-banner",
  },
  callback: (err, response) => {
    if (err) {
      console.error(err);
    } else {
      // Handle displaying the recommended asset
      console.log("Asset Recommendation:", response);
    }
  },
});
```

- `details.type: "asset"` – Specifies that you want an asset recommendation.
- `details.quantity: 1` – Requests a single recommended asset.
- `details.context` – The unique identifier for the slot on your page. This allows Aprimo to know which content slot you want to select the asset from.

A successful response typically includes:

```javascript
{
  "status": 200, "personalisation": [
    {
      "personalisationId": 0,
      "results": [
        {
          "altText": "Man_Professional_1920x300.jpg",
          "assetId": "5d276beb011b4ec89edab1a001703abe",
          "altUrl": "",
          "type": "image",
          "url": "https://p1.aprimocdn.net/demo7/5d276beb-011b-4ec8-9eda-b1a001703abe/Man_Professional_1920x300_Original%20file.JPG"
        }
      ]
    }
  ]
}
```

Key fields:

- `assetId` – The unique identifier of the recommended asset.
- `url` – The direct link to the asset (e.g., an image).
- `altText` – The recommended alt text for the asset.
- `type` – Typically "image" for a banner or hero asset.

#### Action Ranking Personalization Request

Action Ranking allows you to get personalized rankings for a set of items (products, articles, categories) based on user behavior. This is useful when you want to dynamically sort a list of items according to user preferences and behavior.

```javascript
// Get personalized ranking for a set of products
await globalThis.Aprimo.personalisation.sendPersonalisationRequest({
  personalisationType: "ranking",
  details: {
    rankItems: [
      {
        type: "PRODUCT",
        id: "PROD1234",
      },
      {
        type: "PRODUCT",
        id: "PROD5678",
      },
      {
        type: "PRODUCT",
        id: "PROD9012",
      },
    ],
  },
  callback: (err, response) => {
    if (err) {
      console.error(err);
    } else {
      // Handle the ranked items
      console.log("Ranked Items:", response);
    }
  },
});
```

#### Social Proofing Personalization Request

Social Proofing allows you to surface "N people did Y" style messaging (e.g. "10 people viewed this today", "5 people bought this in the last hour") for a set of products, based on aggregate view/add/purchase/stock activity. The API returns structured data (`metric`, `quantity`, `timeframe`); your site formats the display copy. Pass the list of `productCodes` you want messaging for; `metrics`, `timeframes`, `metricThresholds`, and `timeframeThresholds` are optional and let you narrow which metrics/timeframes are returned or override the server-side default thresholds that decide when a message is generated.

```javascript
// Get social proofing data for a set of products
await globalThis.Aprimo.personalisation.sendPersonalisationRequest({
  personalisationType: "socialproofing",
  details: {
    productCodes: ["PROD1234", "PROD5678"],
    metrics: ["VIEWS", "PURCHASES"],
    timeframes: ["HOUR", "TODAY"],
  },
  callback: (err, response) => {
    if (err) {
      console.error(err);
    } else {
      // Handle the social proofing data
      console.log("Product Trends:", response);
    }
  },
});
```

- `details.productCodes` – The list of product codes to fetch social proofing data for.
- `details.metrics` (optional) – Restrict the response to specific metrics (`ADDS`, `PURCHASES`, `STOCK`, `VIEWS`). Omit to receive all metrics.
- `details.timeframes` (optional) – Restrict the response to specific timeframes (`RIGHT_NOW`, `HOUR`, `TODAY`). Omit to receive all timeframes.
- `details.metricThresholds` / `details.timeframeThresholds` (optional) – Override the server's default thresholds that decide when a message is generated for a given metric/timeframe combination.

A successful response typically includes one entry per product code:

```javascript
[
  {
    id: "PROD1234",
    views: [{ metric: "VIEWS", timeframe: "TODAY", quantity: 42 }],
    purchases: [{ metric: "PURCHASES", timeframe: "HOUR", quantity: 3 }],
    totalStock: 120,
    messages: [
      { metric: "VIEWS", timeframe: "TODAY", quantity: 42, score: 3.2 },
      { metric: "PURCHASES", timeframe: "HOUR", quantity: 3, score: 1.1 },
    ],
  },
];
```

Key fields:

- `views` / `adds` / `purchases` / `stock` – Arrays of `ProductMetric` (`{ metric, timeframe, variant, quantity }`) for the requested metrics.
- `totalStock` – The summed stock across all variants of the product.
- `messages` – An array of `ProductMessage` (`{ metric, timeframe, quantity, score }`) — the threshold-gated metrics worth surfacing, ranked by `score`. There is no display text field; build the copy from `metric` / `quantity` / `timeframe` (see the example below).

### Callback Driven Personalization Use Cases

The SDK provides several specialized methods for common personalization scenarios. These methods handle the request/response cycle and provide easy-to-use callbacks for implementing the personalization.

#### 1. Product Ranking

Product listing pages can be ranked using _Product Listing Ranking_, where we score the
relevancy of each product in a set against the current user’s objectives in realtime.

First off we need to create a list of product codes (in this example, we have product cards each with the product code in the data-id attribute of the card):

```javascript
const productCodes = Array.from(document.querySelectorAll(".product-card")).map((el) => el.dataset.id);
```

We then call the SDK with the product codes and a callback method. In this example we use a simple implementation to push the cards into the product-list container, however it is possible to combine this with pinning products and other features in a full implementation.

```javascript
// Rank products on a product listing page
globalThis.Aprimo.personalisation.rankProducts({
  productCodes,
  callback: (err, response) => {
    if (err) {
      console.error("Error ranking products:", err);
      return;
    }

    // Response is an array of { id: string, score: number }
    const ranked = response.sort((a, b) => b.score - a.score).map((item) => item.id);

    // Re-append DOM nodes in ranked order
    const container = document.querySelector("#products-list");
    ranked.forEach((id) => {
      const card = container.querySelector(`.product-card[data- id="${id}"]`);
      container.appendChild(card);
    });
  },
});
```

The SDK will then call Aprimo CIP with the product code list and execute the callback method, reordering the list of products.

#### 2. Dynamic Layout (Page Section Ranking)

You can use _Dynamic Layouts_ to reorder and adapt the component layouts of any given page.

The `rankPageSections` method accepts a callback method and an array of `HTMLElements`, all of which must have an assigned id.

The SDK then scores the actions linked to any URLs found in the anchor tags within each `HTMLElement` and then calls the callback method with an array of `{ section: HTMLElement, score: number }` objects.

A simple utilization of the callback method to then rearrange the order of the sections in the page is shown below, however this can be made as customized as you require in any given implementation.

```javascript
const sections = document.querySelectorAll(".section");
globalThis.Aprimo.personalisation.rankPageSections({
  sections,
  callback: (err, resp) => {
    if (err) {
      console.error("Error ranking sections:", err);
      return;
    }
    // resp: array of { section: HTMLElement, score: number }
    const ranked = resp.sort((a, b) => b.score - a.score);
    const container = document.querySelector(".container");
    ranked.forEach(({ section }) => container.appendChild(section));
  },
});
```

#### 3. Dynamic Signposting (UI Options Ranking)

_Dynamic Signposting_ facilitates insertion of a component into a single page section based on the relevancy of the associated action to a user.

For example, if we had a section of the page designated like this:

```javascript
<div id="signpost-container"></div>
```

And a set of component options (Signup Form or Category Banner CTA) that could fill that space:

```javascript
const signpostVariants = [
  {
    id: "signup",
    type: "CONVERSION",
    callback: function () {
      const container = document.getElementById("signpost-container");
      const form = document.createElement("form");
      form.action = "/newsletter-signup";
      form.method = "POST";
      form.innerHTML = `
        <label for="email">Join our newsletter:</label> <input type="email" id="email" name="email"
        placeholder="you@example.com" required>
        <button type="submit">Subscribe</button>`;
      container.appendChild(form);
    },
  },
  {
    id: "headphones",
    type: "CATEGORY",
    callback: function () {
      const container = document.getElementById("signpost-container");
      container.innerHTML = "";
      const link = document.createElement("a");
      link.href = "/special-offer";
      const img = document.createElement("img");
      img.src = "https://example.com/promo.jpg";
      img.alt = "Special Offer";
      img.style.width = "100%";
      link.appendChild(img);
      container.appendChild(link);
    },
  },
];
```

Then we can call the Personalization SDK like this:

```javascript
globalThis.Aprimo.personalisation.rankUIOptions({ options });
```

It will then rank each option based on the id and type, and then execute the callback function to create the component in the `div` element, with no further action required.

#### 4. Social Proofing

_Social Proofing_ lets you render "N people did Y" style messaging (e.g. "10 people viewed this today") next to products, based on recent view/add/purchase/stock activity.

First, build a list of product codes (in this example, from product cards each with the product code in the `data-id` attribute):

```javascript
const productCodes = Array.from(document.querySelectorAll(".product-card")).map((el) => el.dataset.id);
```

Then call the SDK with the product codes and a callback. The callback receives an array of product trend objects (one per product code), each with a `messages` array of threshold-gated metrics. Format the wording client-side from `metric` / `quantity` / `timeframe`:

```javascript
// Get social proofing messaging for a set of products
globalThis.Aprimo.personalisation.getSocialProofing({
  productCodes,
  callback: (err, response) => {
    if (err) {
      console.error("Error getting social proofing data:", err);
      return;
    }

    // response is an array of ProductTrends, one per product code
    response.forEach((productTrend) => {
      const card = document.querySelector(`.product-card[data-id="${productTrend.id}"]`);
      const topMessage = productTrend.messages?.[0];

      if (card && topMessage) {
        const messageEl = document.createElement("p");
        messageEl.className = "social-proofing-message";
        const when = { RIGHT_NOW: "right now", HOUR: "in the last hour", TODAY: "today" }[topMessage.timeframe] ?? "";
        const verb = { VIEWS: "viewed this", ADDS: "added this to their basket", PURCHASES: "bought this" }[topMessage.metric];
        messageEl.textContent =
          topMessage.metric === "STOCK"
            ? `Only ${topMessage.quantity} left in stock`
            : `${topMessage.quantity} people ${verb} ${when}`.trim();
        card.appendChild(messageEl);
      }
    });
  },
});
```

The SDK will call Aprimo CIP with the product code list and execute the callback with the social proofing data, ready to render onto each product's card. You can also pass `metrics`/`timeframes` to restrict which activity is returned, and `metricThresholds`/`timeframeThresholds` to override the server's default message thresholds.

## Best Practices

1. **Consistent Identifiers**: Use unique and consistent identifiers for content assets and actions to maintain accurate tracking.

2. **Request Batching**: Where possible, Leverage automatic request batching (via `sendRequestInterval`) to optimize API calls. This helps reduce the number of API calls as the user scrolls the page, avoiding performance bottlenecks and ensuring efficient data collection.

3. **Focus on Business-Relevant Actions**: : Avoid tracking everything; instead, focus on key actions that provide business value, such as conversions or engagement with critical content.

4. **Data Layer Integration**: Whenever possible, use a data layer to provide consistent information rather than extracting it from the DOM. This approach is more resilient to design changes in the page UI.

5. **Impression Tracking**: Track impressions only when assets are actually viewed by users, not just when they're loaded.
