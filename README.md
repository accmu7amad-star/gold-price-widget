# gold-price-widget

Lightweight, dependency-free JavaScript widgets that show live gold prices in UAE dirhams (AED).
No API key, no build step, one script tag.

- **Ticker**: gram prices for 24K, 22K, 21K and 18K
- **Table**: gram, ounce, tola, kilogram and gold pound
- Light and dark themes, RTL support, shows how old its data is and marks it "Not live" after 30 minutes
- Served from a static CDN feed, so it adds no load to any origin server

[Live demo](https://redtut.github.io/gold-price-widget/demo.html)

## Install

```html
<div data-gold-widget="ticker"></div>
<script src="https://cdn.jsdelivr.net/gh/redtut/gold-price-widget@main/widget/aed-ticker.js"></script>
```

Table:

```html
<div data-gold-widget="table"></div>
```

## Options

| Attribute | Values | Default |
| --- | --- | --- |
| `data-gold-widget` | `ticker`, `table` | `ticker` |
| `data-theme` | `light`, `dark` | `light` |
| `dir` | `ltr`, `rtl` | page direction |

## Feed

A script on the UAE Dahab server tries to update a static copy of the feed every 5 minutes. The static copy can be late (server or GitHub downtime, and CDN caching of up to 12 hours on the `@main` path), so every feed carries its own `ts` timestamp and the widget shows the age of the numbers it displays. Static copy on the CDN:

```
https://cdn.jsdelivr.net/gh/redtut/gold-price-widget@main/feed/latest.json
```

You can use the same file directly in your own code, and you should check `ts` before trusting a price. The widget reads the live endpoint `https://uae-dahab.com/api/gold-prices` first (CORS enabled, rate limited). If it is unreachable or older than 30 minutes, it falls back to the static copy on GitHub and then the CDN copy, and always shows the age of what it displays.

## Data

Prices are calculated reference prices, not retail quotes: spot XAU/USD from
[gold-api.com](https://gold-api.com/), converted at the fixed USD/AED peg of 3.6725.
Method: spot XAU/USD from [gold-api.com](https://gold-api.com/), converted at the fixed USD/AED peg of 3.6725. AED per gram = AED per troy ounce / 31.1034768; karat prices scale by purity (22K = 24K x 22/24, and so on); the ounce, tola (11.6638 g), kilogram and 7-gram gold pound derive from the same gram price. Full methodology: <https://uae-dahab.com/methodology>

## Other currencies

See [gold-price-widget-multicurrency](https://github.com/redtut/gold-price-widget-multicurrency).

## Privacy note

On first load the widget sends one lightweight ping to `https://uae-dahab.com/api/widget-ping` carrying only the host page origin and path (for example `https://example.com/page`). This lets us see which sites embed the widget even when the browser hides the Referer header. The ping carries no cookies, no query string from your page, no storage, and no personal data, and it fails silently: if the endpoint is unreachable the widget is unaffected.

## Attribution

The widget footer includes a small "Powered by UAE Dahab" link. Please keep it in place.

## License

MIT
