# Aprimo Content Intelligence and Personalization JavaScript SDK

This directory contains the Aprimo Content Intelligence and Personalization SDK, including the developer guide, demos, and library files.

### Aprimo's Open Source Policy 
This code is provided by Aprimo _as-is_ as an example of how you might solve a specific business problem. It is not intended for direct use in Production without modification.

You are welcome to submit issues or feedback to help us improve visibility into potential bugs or enhancements. Aprimo may, at its discretion, address minor bugs, but does not guarantee fixes, vulnerability remediation or ongoing support.

It is expected that developers who clone or use this code take full responsibility for supporting, maintaining, securing, and vulnerability management of any deployments derived from it.

If you are interested in a production-ready and supported version of this solution, please contact your Aprimo account representative. They can connect you with our technical services team or a partner who may be able to build and support a packaged implementation for you.

Please note: This code may include references to non-Aprimo services or APIs. You are responsible for acquiring any required credentials or API keys to use those services—Aprimo does not provide them.

## Directory Structure

```
/
├── lib/                    # Core SDK library files
├── demos/                  # Demo applications
└── DEVELOPER_GUIDE.md      # Comprehensive developer documentation
```

## Library Files (`lib/`)

The `lib/` directory contains the core SDK files:

- `core.js` - Core SDK functionality and initialization
- `tracking.js` - Tracking and analytics functionality
- `personalisation.js` - Personalization and recommendation features

## Demo Applications (`demos/`)

The `demos/` directory contains example applications demonstrating various SDK features:

### Ranking Demos
- `product-ranking/` - Demonstrates product ranking and reordering
- `page-section-ranking/` - Shows how to rank and reorder page sections

### Content Demos
- `content-decisioning/` - Shows how to select a single recommended asset from a content slot
- `content-recommendations/` - Demonstrates getting multiple content recommendations
- `ui-options-ranking/` - Illustrates content signposting and dynamic UI component selection

### Tracking Demos
- `asset-impression/` - Shows how to track asset impressions
- `form-tracking/` - Demonstrates tracking click events and conversions on form submissions
- `article-view/` - Illustrates article view tracking
- `checkout-confirmation/` - Shows checkout completion tracking
- `product-view/` - Demonstrates product view and add-to-cart tracking

Each demo includes:
- HTML template with responsive design
- JavaScript implementation
- Example tracking calls
- Visual feedback for tracking events

## Developer Guide (`DEVELOPER_GUIDE.md`)

The `DEVELOPER_GUIDE.md` provides comprehensive documentation for the SDK.

## Getting Started

1. Review the `DEVELOPER_GUIDE.md` for setup instructions
2. Explore the demo applications to understand different use cases
3. Use the library files from the `lib/` directory in your implementation

## Support

For additional support or questions, please refer to the developer guide or contact the Aprimo support team. 
