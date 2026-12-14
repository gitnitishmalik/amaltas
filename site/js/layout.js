/* Shared page chrome: header, side menu, search overlay, footer and cookie bar.
   Edit the menu here once and every page picks it up.
   Pages mark slots with <div data-slot="header"></div> and <div data-slot="footer"></div>. */
(function () {
  const ICON = {
    search: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="6.8" cy="6.8" r="5.6"/><path d="M11 11l4.3 4.3"/></svg>',
    user: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="8" cy="4.8" r="3.4"/><path d="M1.6 15.4c0-3.4 2.9-5.6 6.4-5.6s6.4 2.2 6.4 5.6z"/></svg>',
    heart: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M8 14.3S1.2 10.2 1.2 5.6A3.6 3.6 0 0 1 8 3.9a3.6 3.6 0 0 1 6.8 1.7C14.8 10.2 8 14.3 8 14.3z"/></svg>',
    bag: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M2.2 5.2h11.6l-.9 10H3.1z"/><path d="M5.4 5.2V3.8a2.6 2.6 0 0 1 5.2 0v1.4"/></svg>',
    chev: '<svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1"><path d="M1 3l4 4 4-4"/></svg>'
  };
  window.AMALTAS_ICON = ICON;

  // ---- menu structure (desktop side menu + mobile panels) ----
  const S = "assets/img/sections/";
  const MENU = [
    { id: "products", label: "Products", href: "shop.html?cat=prints", sub: [
      ["Prints", "shop.html?cat=prints", S + "arch-courtyard.jpg"],
      ["Fabrics", "shop.html?cat=fabrics", S + "mughal-room.jpg"],
      ["Upholstery", "shop.html?cat=upholstery", S + "blue-armchair.jpg"],
      ["Homewares", "shop.html?cat=homewares", S + "console-room.jpg"],
      ["Swatch Box", "index.html#swatch-box", S + "gift-box.jpg"]
    ], filters: true },
    { id: "design", label: "Shop Your Room Design", href: "index.html#shop-your-room", sub: [
      ["How it works", "index.html#shop-your-room", S + "compass.jpg"],
      ["Start your design", "contact.html#form", S + "room-green-2.jpg"],
      ["Swatch Box", "index.html#swatch-box", S + "gift-box.jpg"]
    ] },
    { id: "inspiration", label: "Inspiration", href: "journal.html", sub: [
      ["Journal", "journal.html", S + "origin.jpg"],
      ["Rooms", "index.html#rooms", S + "room-green.jpg"],
      ["Community", "index.html#community", S + "rose-room.jpg"]
    ] },
    { id: "about", label: "About", href: "about.html", sub: [
      ["Our story", "about.html", S + "origin.jpg"],
      ["The artisans", "about.html#artisans", S + "block-press.jpg"],
      ["From India, with love", "about.html#love", S + "tags-seal.jpg"]
    ] },
    { id: "support", label: "Support", href: "contact.html", sub: [
      ["Contact", "contact.html", S + "hand-paint.jpg"],
      ["Shipping & returns", "#", S + "gift-box.jpg"],
      ["Care guide", "#", S + "drapes-2.jpg"],
      ["FAQ's", "#", S + "wood-inlay.jpg"]
    ] }
  ];
  const FILTERS = {
    Categories: [["Prints", "shop.html?cat=prints"], ["Fabrics", "shop.html?cat=fabrics"], ["Upholstery", "shop.html?cat=upholstery"], ["Homewares", "shop.html?cat=homewares"]],
    Collections: [["The Prints of India", "shop.html?cat=prints"], ["The Mughal Garden", "shop.html?cat=fabrics"], ["The Rose Courtyard", "shop.html?cat=fabrics"], ["Malabar", "shop.html?cat=upholstery"], ["Signature", "shop.html?cat=fabrics"]],
    Colours: [["Ivory", "#"], ["Gold / Ochre", "#"], ["Green", "#"], ["Indigo / Blue", "#"], ["Rose / Blush", "#"], ["Sepia", "#"]],
    Room: [["Living room", "#"], ["Bedroom", "#"], ["Dining", "#"], ["Kids", "#"]],
    Style: [["Botanical", "#"], ["Toile", "#"], ["Stripes", "#"], ["Buti", "#"]],
    "Best Sellers": [["View best sellers", "shop.html?cat=prints"]],
    "View all": [["All products", "shop.html?cat=prints"]]
  };

  const secondary = [["Prints", "shop.html?cat=prints", "prints"], ["Fabrics", "shop.html?cat=fabrics", "fabrics"], ["Upholstery", "shop.html?cat=upholstery", "upholstery"], ["Homewares", "shop.html?cat=homewares", "homewares"]];
  const cat = new URLSearchParams(location.search).get("cat");

  const header = `
  <header id="header">
    <div class="bar">
      <button class="open-menu" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
      <nav class="secondary-nav" aria-label="Product categories"><ul>
        ${secondary.map(([t, h, c]) => `<li><a class="u-line${document.body.dataset.page === "shop" && cat === c ? " active" : ""}" href="${h}">${t}</a></li>`).join("")}
      </ul></nav>
      <div class="logo"><a href="index.html" aria-label="Amaltas Home"><span class="mask-logo"></span></a></div>
      <div class="actions">
        <button class="search-btn icon-links" type="button" aria-label="Search">${ICON.search}</button>
        <div class="w-buy"><a class="u-line" href="index.html#shop-your-room">Shop your room</a></div>
        <div class="lang"><button type="button" aria-haspopup="true">EN ${ICON.chev}</button><ul><li><a href="#">English</a></li><li><a href="#" lang="ar">العربية</a></li></ul></div>
        <ul class="icon-links">
          <li class="hide-sm"><a href="#" aria-label="Account">${ICON.user}</a></li>
          <li class="hide-sm"><a href="#" aria-label="Wishlist">${ICON.heart}</a></li>
          <li><a href="#" aria-label="Bag">${ICON.bag}<sub class="bag-count">0</sub></a></li>
        </ul>
      </div>
    </div>
  </header>`;

  const desktopSubs = MENU.map(m => `
      <div class="submenu-wrapper" data-sub="${m.id}">
        <ul class="submain-menu">${m.sub.map(([t, h, img]) => `<li><a href="${h}" data-img="${img}">${t}</a></li>`).join("")}</ul>
        ${m.filters ? `<div class="bottom-filters">
          <button class="open-filters" type="button">Filters</button>
          <div class="filter-block">
            <ul class="fiter-menu">${Object.keys(FILTERS).map((g, i) => `<li><a href="#" data-group="${i}" class="${i === 0 ? "active" : ""}">${g}</a></li>`).join("")}</ul>
            <div class="sub-filter-wrapper">${Object.values(FILTERS).map((opts, i) => `<ul class="filter-submenu${i === 0 ? " show" : ""}" data-group="${i}">${opts.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>`).join("")}</div>
          </div>
        </div>` : `<div class="bottom-filters" aria-hidden="true" style="visibility:hidden"></div>`}
      </div>`).join("");

  const mobilePanels = MENU.map(m => `
      <div class="sblock" data-sub="${m.id}">
        <button class="back-link" type="button">${m.label}</button>
        <ul class="submenu">${m.sub.map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul>
        ${m.filters ? `<a class="bottom-filters" href="shop.html?cat=prints">Filters</a>` : ""}
      </div>`).join("");

  const nav = `
  <div class="main-nav" aria-hidden="true">
    <div class="scrim" data-close></div>
    <div class="featured"><img alt="" src=""></div>
    <div class="nav-inner">
      <div class="main-menu-wrapper">
        <form class="search-form mobile-only" action="shop.html"><input type="search" name="q" placeholder="Search" aria-label="Search" style="border:0;border-bottom:1px solid;font:400 1.8rem var(--sans);width:100%;padding:.4rem 0;outline:none"></form>
        <ul class="main-menu">${MENU.map(m => `<li><a href="${m.href}" data-sub="${m.id}">${m.label}</a></li>`).join("")}</ul>
      </div>
      <ul class="btn-holder">
        <li><a href="index.html#swatch-box">Swatch Box</a></li>
        <li><a href="contact.html">Trade enquiries</a></li>
        <li><a href="#">Log in</a></li>
        <li class="mobile-only"><a href="#">English / العربية</a></li>
      </ul>
      <div class="sub-menus">${desktopSubs}</div>
      ${mobilePanels}
    </div>
  </div>`;

  const search = `
  <div class="search-overlay" aria-hidden="true">
    <div class="panel">
      <form action="shop.html" role="search"><input type="search" name="q" placeholder="Search prints, fabrics, rooms" aria-label="Search" autocomplete="off"></form>
      <ul class="suggest"></ul>
    </div>
    <div class="scrim" data-close></div>
  </div>`;

  const footer = `
  <footer id="footer">
    <div class="footer-body">
      <div class="footer-cell"><div class="footer-cell-body"><h4>Support</h4><ul class="footer-links">
        <li><a href="contact.html">Contact</a></li><li><a href="index.html#swatch-box">Swatch Box</a></li><li><a href="index.html#shop-your-room">Shop Your Room Design</a></li><li><a href="#">Care guide</a></li><li><a href="#">FAQ's</a></li></ul></div></div>
      <div class="footer-cell"><div class="footer-cell-body"><h4>Legal</h4><ul class="footer-links">
        <li><a href="#">Shipping and returns</a></li><li><a href="#">Cookies policy</a></li><li><a href="#">Privacy policy</a></li><li><a href="#">Terms</a></li></ul></div></div>
      <div class="footer-cell"><div class="footer-cell-body"><h4>About us</h4><ul class="footer-links">
        <li><a href="about.html">Our story</a></li><li><a href="about.html#artisans">The artisans</a></li><li><a href="journal.html">Journal</a></li></ul></div></div>
      <div class="footer-cell"><div class="footer-cell-body"><h4>Follow us</h4><ul class="footer-links">
        <li><a href="https://www.instagram.com/amaltashome/" target="_blank" rel="noopener">Instagram</a></li><li><a href="#">Facebook</a></li><li><a href="#">Pinterest</a></li></ul></div></div>
    </div>
    <div class="footer-logo-section"><h5>From India,<br>with love</h5><span class="footer-logo" role="img" aria-label="Amaltas flower"></span></div>
    <div class="footer-bottom"><p>Amaltas Home ©${new Date().getFullYear()}</p></div>
  </footer>
  <div class="cookie-bar" role="dialog" aria-label="Cookies">
    We use cookies to run the site and, with your consent, to understand how it is used.
    <div class="row"><button class="btn" data-cookie="deny" type="button">Deny</button><button class="btn" data-cookie="accept" type="button">Accept</button></div>
  </div>`;

  const put = (slot, html) => { const el = document.querySelector(`[data-slot="${slot}"]`); if (el) el.outerHTML = html; };
  put("header", header + nav + search);
  put("footer", footer);
})();
