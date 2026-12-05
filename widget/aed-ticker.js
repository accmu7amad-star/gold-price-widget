/* UAE Dahab Gold Widgets (AED) - embed live UAE gold prices on any site.
 * Data: https://uae-dahab.com feed (refreshed every ~5 minutes via CDN mirror).
 * No API key. Usage and options: https://github.com/accmu7amad-star/uae-dahab-gold-widgets
 */
(function () {
  "use strict";
  var FEEDS = [
    "https://cdn.jsdelivr.net/gh/accmu7amad-star/uae-dahab-gold-widgets@main/feed/latest.json",
    "https://uae-dahab.com/api/gold-prices"
  ];
  var REFRESH_MS = 5 * 60 * 1000;

  function fmt(n, d) {
    return Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function fetchFeed(i) {
    if (i >= FEEDS.length) return Promise.reject(new Error("no feed"));
    return fetch(FEEDS[i], { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("feed " + r.status);
      return r.json();
    }).catch(function () { return fetchFeed(i + 1); });
  }

  function poweredBy(theme) {
    var a = document.createElement("a");
    a.href = "https://uae-dahab.com/?utm_source=widget&utm_medium=embed";
    a.target = "_blank";
    a.rel = "nofollow noopener";
    a.textContent = "Powered by UAE Dahab";
    a.style.cssText = "font:11px system-ui,sans-serif;text-decoration:none;opacity:.65;color:" +
      (theme === "dark" ? "#e8c96a" : "#8a6d1d") + ";";
    return a;
  }

  function renderTicker(el, data, opts) {
    var theme = opts.theme || "light";
    var bg = theme === "dark" ? "#141210" : "#ffffff";
    var fg = theme === "dark" ? "#e8c96a" : "#1a1a1a";
    var border = theme === "dark" ? "#3a3220" : "#e3d9b8";
    var k = data.karats || {};
    var items = [["24K", k["24K"]], ["22K", k["22K"]], ["21K", k["21K"]], ["18K", k["18K"]]]
      .filter(function (x) { return x[1]; })
      .map(function (x) { return '<span style="white-space:nowrap"><b>' + x[0] + "</b> " + fmt(x[1], 2) + " AED</span>"; })
      .join('<span style="opacity:.4;padding:0 8px">|</span>');
    el.innerHTML =
      '<div dir="' + (opts.dir || "ltr") + '" style="display:flex;flex-wrap:wrap;align-items:center;gap:4px;' +
      "background:" + bg + ";color:" + fg + ";border:1px solid " + border + ";border-radius:8px;" +
      'padding:8px 14px;font:14px system-ui,sans-serif">' +
      '<span style="font-weight:700">Gold/g</span>' +
      '<span style="opacity:.4;padding:0 8px">|</span>' + items + "</div>";
    el.firstChild.appendChild(poweredBy(theme));
    el.firstChild.style.gap = "10px";
  }

  function renderTable(el, data, opts) {
    var theme = opts.theme || "light";
    var bg = theme === "dark" ? "#141210" : "#ffffff";
    var fg = theme === "dark" ? "#eee" : "#1a1a1a";
    var border = theme === "dark" ? "#3a3220" : "#e3d9b8";
    var u = data.units || {};
    var rows = [["Gram 24K", (data.karats || {})["24K"]], ["Ounce", u.ounce], ["Tola", u.tola], ["Kilogram", u.kilo], ["Gold Pound (8g 21K)", u.goldPound]]
      .filter(function (r) { return r[1]; })
      .map(function (r) {
        return '<tr style="border-bottom:1px solid ' + border + '"><td style="padding:8px 12px">' + r[0] +
          '</td><td style="padding:8px 12px;text-align:right;font-variant-numeric:tabular-nums">' + fmt(r[1], 2) + " AED</td></tr>";
      }).join("");
    el.innerHTML =
      '<div dir="' + (opts.dir || "ltr") + '" style="background:' + bg + ";color:" + fg + ";border:1px solid " + border +
      ';border-radius:8px;overflow:hidden;font:14px system-ui,sans-serif;max-width:340px">' +
      '<table style="width:100%;border-collapse:collapse"><tbody>' + rows + "</tbody></table></div>";
    el.firstChild.appendChild(poweredBy(theme));
    el.firstChild.style.paddingBottom = "6px";
    el.firstChild.lastChild.style.display = "block";
    el.firstChild.lastChild.style.textAlign = "center";
  }

  function boot() {
    var nodes = document.querySelectorAll("[data-uaedahab-widget]");
    if (!nodes.length) return;
    function paint() {
      fetchFeed(0).then(function (data) {
        nodes.forEach(function (el) {
          var type = el.getAttribute("data-uaedahab-widget") || "ticker";
          var opts = { theme: el.getAttribute("data-theme"), dir: el.getAttribute("dir") || document.dir };
          if (type === "table") renderTable(el, data, opts); else renderTicker(el, data, opts);
        });
      }).catch(function () {});
    }
    paint();
    setInterval(paint, REFRESH_MS);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
