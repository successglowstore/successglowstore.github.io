/* SUCCESS GLOW VENTURES: builds the header, footer and product cards from data.js and ready.js.
   You should not need to edit this file to add products or photos. */
(function () {
  "use strict";
  var S = window.SGV;
  if (!S) { return; }
  var R = window.SGV_READY || { updated: "", items: [] };
  var page = document.body.getAttribute("data-page") || "";
  var HELLO = "Hello " + S.name + ", ";

  var ICONS = {
    fragrance: '<path d="M9 3h6v3H9zM8 6h8l1 4v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V10z"/>',
    fashion: '<path d="M12 8V6.5a2 2 0 1 0-2-2M12 8l9 7a1 1 0 0 1-.6 1.8H3.6A1 1 0 0 1 3 15z"/>',
    household: '<path d="M12 3C9 8 6 11 6 15a6 6 0 0 0 12 0c0-4-3-7-6-12z"/>',
    more: '<path d="M5 8h14l1 12H4zM9 8V6a3 3 0 0 1 6 0v2"/>'
  };

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (html !== undefined) { e.innerHTML = html; }
    return e;
  }
  function wa(msg) {
    return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg);
  }
  function waLink(cls, label, msg) {
    var a = el("a", cls, esc(label));
    a.href = wa(msg);
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  /* Photo box. If the image file does not exist yet, show "Photo coming soon"
     (or remove the box completely when hideFrom is given). */
  function photo(src, alt, hideFrom) {
    var box = el("div", "ph-box");
    var img = document.createElement("img");
    img.alt = alt;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", function () {
      if (hideFrom) {
        if (box.parentNode) { box.parentNode.removeChild(box); }
        if (!hideFrom.children.length && hideFrom.parentNode) { hideFrom.parentNode.removeChild(hideFrom); }
        return;
      }
      if (img.parentNode === box) { box.removeChild(img); }
      box.classList.add("empty");
      box.appendChild(el("span", "", "Photo coming soon"));
    });
    img.src = src;
    box.appendChild(img);
    return box;
  }

  function header() {
    var host = document.getElementById("site-header");
    if (!host) { return; }
    var links = S.nav.map(function (n) {
      return '<a href="' + n[1] + '"' + (n[2] === page ? ' aria-current="page"' : "") + ">" + esc(n[0]) + "</a>";
    }).join("");
    host.innerHTML =
      '<header class="site-head"><div class="bar">' +
      '<a class="brand" href="index.html"><img src="logo-dark.png" alt="SGV monogram" width="56" height="56"><span>Success Glow<br>Ventures</span></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav">Menu</button>' +
      '<nav id="main-nav" aria-label="Main">' + links + "</nav></div></header>";
    var btn = host.querySelector(".menu-btn");
    var nav = host.querySelector("nav");
    function close() { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { close(); btn.focus(); }
    });
  }

  function footer() {
    var host = document.getElementById("site-footer");
    if (!host) { return; }
    host.innerHTML =
      '<footer><div class="wrap"><div><img src="logo-light.png" alt="SGV monogram" width="56" height="56">' +
      '<p class="fname">' + esc(S.name) + "</p><p>" + esc(S.location) + "<br>We deliver worldwide.</p></div>" +
      '<div><p><a href="' + wa(HELLO + "I'd like to ask a question.") + '" target="_blank" rel="noopener">WhatsApp: ' + esc(S.phone) + "</a></p>" +
      '<p><a href="' + S.facebook + '" target="_blank" rel="noopener">Facebook</a></p>' +
      '<p><a href="mailto:' + S.email + '">' + esc(S.email) + "</a></p></div>" +
      '<p class="copy">&copy; ' + new Date().getFullYear() + " " + esc(S.name) + ". Quality you can trust.</p></div></footer>";
  }

  function card(c) {
    var a = el("article", "card");
    a.appendChild(photo("images/collages/" + c.id + ".jpg", c.title + " photos"));
    var b = el("div", "card-body");
    b.appendChild(el("h3", "", esc(c.title)));
    if (c.items) { b.appendChild(el("p", "items", esc(c.items))); }
    b.appendChild(el("p", "price", "Ask for price"));
    b.appendChild(waLink("btn", c.button || "Ask on WhatsApp",
      c.message || HELLO + "I'd like to ask about " + c.title + " (price and options)."));
    a.appendChild(b);
    return a;
  }

  function sections(host) {
    var list = (S.catalogue && S.catalogue[host.getAttribute("data-key")]) || [];
    list.forEach(function (sec) {
      var s = el("section");
      var w = el("div", "wrap");
      s.appendChild(w);
      if (sec.heading) { w.appendChild(el("h2", "", esc(sec.heading))); }
      var g = el("div", "cards");
      sec.cards.forEach(function (c) { g.appendChild(card(c)); });
      w.appendChild(g);
      host.appendChild(s);
    });
  }

  function ready(host) {
    var items = R.items || [];
    var w = el("div", "wrap ready");
    w.appendChild(el("h2", "mini", "Ready-to-wear dresses"));
    w.appendChild(el("p", "sub", "Already sewn. Pick up in Uyo."));
    if (items.length) {
      if (R.updated) { w.appendChild(el("p", "sub small", "Last updated: " + esc(R.updated))); }
      var g = el("div", "cards");
      items.forEach(function (it) {
        var c = el("article", "card" + (it.sold ? " sold" : ""));
        var ph = photo("images/ready/" + it.photo, it.name);
        if (it.sold) { ph.appendChild(el("span", "tag", "Sold")); }
        c.appendChild(ph);
        var b = el("div", "card-body");
        b.appendChild(el("h3", "", esc(it.name)));
        if (it.size) { b.appendChild(el("p", "items", "Size: " + esc(it.size))); }
        b.appendChild(el("p", "price", "Ask for price"));
        if (it.sold) {
          b.appendChild(waLink("btn", "Ask for a similar piece",
            HELLO + "I saw the " + it.name + " on your site. Do you have a similar piece?"));
        } else {
          b.appendChild(waLink("btn", "Is this still available?",
            HELLO + "is the " + it.name + (it.size ? " (size " + it.size + ")" : "") + " still available?"));
        }
        c.appendChild(b);
        g.appendChild(c);
      });
      w.appendChild(g);
    } else {
      w.appendChild(el("p", "items", "New pieces are added as they are sewn. Ask us what is ready now."));
      w.appendChild(waLink("btn alt", "Ask what is ready", HELLO + "what ready-to-wear dresses do you have now?"));
    }
    host.appendChild(w);
  }

  function tiles(host) {
    (S.tiles || []).forEach(function (t) {
      var a = el("a", "tile");
      a.href = t.href;
      a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">' +
        (ICONS[t.icon] || "") + "</svg><h3>" + esc(t.title) + "</h3><p>" + esc(t.text) + "</p>";
      host.appendChild(a);
    });
  }

  function owner(host) {
    [["owner-at-work.jpg", "The owner at work"],
     ["owner-portrait.jpg", "Portrait of the owner"],
     ["making-process.jpg", "How our products are made"]].forEach(function (f) {
      host.appendChild(photo("images/owner/" + f[0], f[1], host));
    });
  }

  header();
  footer();
  Array.prototype.forEach.call(document.querySelectorAll("[data-render]"), function (host) {
    var kind = host.getAttribute("data-render");
    if (kind === "sections") { sections(host); }
    else if (kind === "ready") { ready(host); }
    else if (kind === "tiles") { tiles(host); }
    else if (kind === "owner") { owner(host); }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-wa]"), function (a) {
    a.href = wa(a.getAttribute("data-wa"));
    a.target = "_blank";
    a.rel = "noopener";
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-fill]"), function (a) {
    var k = a.getAttribute("data-fill");
    if (k === "facebook") { a.href = S.facebook; a.target = "_blank"; a.rel = "noopener"; }
    if (k === "email") { a.href = "mailto:" + S.email; }
  });
})();
