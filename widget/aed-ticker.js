/* Gold Price Widget (AED) - embeddable live gold price ticker and table.
 * Data: JSON feed with its own timestamp. The widget shows the feed age and
 * marks prices older than 30 minutes as not live. No API key.
 * Usage and options: https://github.com/accmu7amad-star/gold-price-widget
 */
(function () {
  "use strict";
  var FEEDS = [
    "https://uae-dahab.com/api/gold-prices",
    "https://raw.githubusercontent.com/accmu7amad-star/gold-price-widget/main/feed/latest.json",
    "https://cdn.jsdelivr.net/gh/accmu7amad-star/gold-price-widget@main/feed/latest.json"
  ];
  var REFRESH_MS = 5 * 60 * 1000;
  var STALE_MS = 30 * 60 * 1000;
  var PING_URL = "https://uae-dahab.com/api/widget-ping";

  // First-load ping: tells us which page embedded the widget even when the
  // browser suppresses the Referer header. Once per page load, origin + path
  // only (no query string, no cookies, no storage, no personal data), and it
  // fails silently so the widget is never affected if the endpoint is down.
  function ping() {
    try {
      var u = PING_URL + "?u=" + encodeURIComponent(location.origin + location.pathname);
      if (navigator.sendBeacon) { navigator.sendBeacon(u); return; }
      fetch(u, { mode: "no-cors", cache: "no-store", keepalive: true }).catch(function () {});
    } catch (e) {}
  }

  function ageMs(data) {
    var t = data && data.ts ? Date.parse(data.ts) : NaN;
    return isNaN(t) ? Infinity : Date.now() - t;
  }

  function agoText(ms) {
    if (!isFinite(ms)) return "update time unknown";
    var m = Math.max(0, Math.round(ms / 60000));
    if (m < 1) return "updated just now";
    if (m < 60) return "updated " + m + " min ago";
    var h = Math.floor(m / 60);
    if (h < 48) return "updated " + h + " h ago";
    return "updated " + Math.floor(h / 24) + " d ago";
  }

  function statusLine(data, theme) {
    var ms = ageMs(data), stale = !(ms <= STALE_MS);
    var s = document.createElement("span");
    s.style.cssText = "font:11px system-ui,sans-serif;opacity:" + (stale ? "1" : ".65") + ";color:" +
      (stale ? "#b3261e" : (theme === "dark" ? "#e8c96a" : "#8a6d1d")) + ";";
    s.textContent = (stale ? "Not live: " : "") + agoText(ms);
    return s;
  }

  function fmt(n, d) {
    return Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  // Try each feed in order and keep the first one that is fresh. If none is
  // fresh, return the newest one found so the widget can label it as not live.
  function fetchFeed(i, best) {
    if (i >= FEEDS.length) return best ? Promise.resolve(best) : Promise.reject(new Error("no feed"));
    return fetch(FEEDS[i], { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("feed " + r.status);
      return r.json();
    }).then(function (d) {
      if (ageMs(d) <= STALE_MS) return d;
      return fetchFeed(i + 1, !best || ageMs(d) < ageMs(best) ? d : best);
    }, function () { return fetchFeed(i + 1, best); });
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
    el.firstChild.appendChild(statusLine(data, theme));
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
    el.firstChild.appendChild(statusLine(data, theme));
    el.firstChild.appendChild(poweredBy(theme));
    el.firstChild.style.paddingBottom = "6px";
    el.firstChild.lastChild.style.display = "block";
    el.firstChild.lastChild.style.textAlign = "center";
  }

  function boot() {
    var nodes = document.querySelectorAll("[data-gold-widget]");
    if (!nodes.length) return;
    ping();
    function paint() {
      fetchFeed(0, null).then(function (data) {
        nodes.forEach(function (el) {
          var type = el.getAttribute("data-gold-widget") || "ticker";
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
