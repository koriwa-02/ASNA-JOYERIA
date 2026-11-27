import { defineCloudflareConfig } from "@opennextjs/cloudflare";
// The storefront uses WooCommerce's original image URLs, not Next's image optimizer.
// Cloudflare serves original images directly, so no native Sharp binary is needed.
export default { ...defineCloudflareConfig(), imageOptimization: { install: { packages: [] } } };
