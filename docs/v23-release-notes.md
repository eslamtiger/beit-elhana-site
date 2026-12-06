# V23 customer experience
- Preview indexing remains disabled intentionally. Standalone product, recipe and collection pages have canonical and metadata. For commercial launch, use the final domain and enable indexing/sitemap only after approval.
- Website uses existing approved product photos; obtain original images for missing products, verified reviews with consent, actual packed weights, label facts and stock. No fabricated data.
- The checkout is a WhatsApp request, not a persisted or confirmed order. Optional fields remain in page memory and are transmitted only when the customer sends the WhatsApp message. Codes are requested for manual confirmation only.
- dataLayer events are available for future consent-aware analytics configuration; no purchase event is fired on WhatsApp handoff.
- POS/Supabase was not changed; integration, orders, inventory, validated coupons, payment and loyalty require separate secure server-side implementation.
- Existing IDs, prices and recipes remain unchanged.
- Static landing pages generated from current catalog; regenerate upon price/data updates before commercial launch.
