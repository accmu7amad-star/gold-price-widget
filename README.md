# UAE Dahab Gold Widgets (AED)

Free, embeddable gold price widgets for websites, powered by live UAE gold prices from
[uae-dahab.com](https://uae-dahab.com). No API key, no signup, no dependencies.

- **Ticker bar** - gram prices for 24K / 22K / 21K / 18K in AED
- **Price table** - gram, ounce, tola, kilogram and gold pound in AED
- Light and dark themes, RTL-friendly, auto-refreshes every 5 minutes

## Quick start

Paste this anywhere in your HTML:

```html
<div data-uaedahab-widget="ticker"></div>
<script src="https://cdn.jsdelivr.net/gh/accmu7amad-star/uae-dahab-gold-widgets@main/widget/aed-ticker.js"></script>
```

For the price table:

```html
<div data-uaedahab-widget="table"></div>
```

Dark theme: add `data-theme="dark"` to the widget div.

**Live demo:** open `demo.html` in this repo (or enable GitHub Pages and visit the demo page).

## Data source

Prices are calculated reference prices (not retail quotes): spot XAU/USD via
[gold-api.com](https://gold-api.com/), converted at the fixed USD/AED peg of 3.6725.
Methodology: <https://uae-dahab.com/methodology>

The widget loads a cached JSON feed refreshed every ~5 minutes from a CDN mirror of
`https://uae-dahab.com/api/gold-prices`, so your visitors never hit the origin server.
If the mirror is unreachable it falls back to the live endpoint (rate-limited, CORS-open).

Every widget includes a small "Powered by UAE Dahab" attribution link. Keeping it is
appreciated and is what keeps this feed free.

## Other currencies

Need prices in SAR, QAR, KWD, EGP or other currencies? Use the multi-currency edition:
[uae-dahab-gold-widgets-fx](https://github.com/accmu7amad-star/uae-dahab-gold-widgets-fx)

## License

MIT - see [LICENSE](LICENSE).
