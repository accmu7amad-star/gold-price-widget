# gold-price-widget

Lightweight, dependency-free JavaScript widgets that show live gold prices in UAE dirhams (AED).
No API key, no build step, one script tag.

- **Ticker**: gram prices for 24K, 22K, 21K and 18K
- **Table**: gram, ounce, tola, kilogram and gold pound
- Light and dark themes, RTL support, refreshes every 5 minutes
- Served from a static CDN feed, so it adds no load to any origin server

[Live demo](https://accmu7amad-star.github.io/gold-price-widget/demo.html)

## Install

```html
<div data-gold-widget="ticker"></div>
<script src="https://cdn.jsdelivr.net/gh/accmu7amad-star/gold-price-widget@main/widget/aed-ticker.js"></script>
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

The widget reads a static JSON file refreshed every 5 minutes by a GitHub Actions job:

```
https://cdn.jsdelivr.net/gh/accmu7amad-star/gold-price-widget@main/feed/latest.json
```

You can use the same file directly in your own code. If the CDN is unreachable the widget falls
back to the live endpoint at `https://uae-dahab.com/api/gold-prices` (CORS enabled, rate limited).

## Data

Prices are calculated reference prices, not retail quotes: spot XAU/USD from
[gold-api.com](https://gold-api.com/), converted at the fixed USD/AED peg of 3.6725.
Method: <https://uae-dahab.com/methodology>

## Other currencies

See [gold-price-widget-multicurrency](https://github.com/accmu7amad-star/gold-price-widget-multicurrency).

## Attribution

The widget footer includes a small "Powered by UAE Dahab" link. Please keep it in place.

## License

MIT
