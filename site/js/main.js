/* Behaviour for every page. Pure JS, no libraries. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const body = document.body;
  const D = window.AMALTAS;
  const ICON = window.AMALTAS_ICON;
  const desktop = () => matchMedia("(min-width: 1090px)").matches;

  /* ---------- header: transparent at top, beige once scrolled ---------- */
  const onScroll = () => body.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- side menu ---------- */
  const nav = $(".main-nav");
  const burger = $(".open-menu");
  const featured = $(".main-nav .featured");
  function setMenu(open) {
    body.classList.toggle("menu-opened", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.setAttribute("aria-hidden", !open);
    if (!open) {
      $$(".submenu-wrapper.show, .sblock.opened, .bottom-filters.open").forEach(e => e.classList.remove("show", "opened", "open"));
      $$(".main-menu a.active").forEach(a => a.classList.remove("active"));
      featured.classList.remove("on");
    }
  }
  burger.addEventListener("click", () => { setSearch(false); setMenu(!body.classList.contains("menu-opened")); });
  $$("[data-close]", nav).forEach(e => e.addEventListener("click", () => setMenu(false)));

  function showSub(id) {
    $$(".main-menu a").forEach(a => a.classList.toggle("active", a.dataset.sub === id));
    $$(".submenu-wrapper").forEach(w => w.classList.toggle("show", w.dataset.sub === id));
  }
  $$(".main-menu a").forEach(a => {
    a.addEventListener("mouseenter", () => { if (desktop()) showSub(a.dataset.sub); });
    a.addEventListener("click", e => {
      if (!desktop()) { e.preventDefault(); $(`.sblock[data-sub="${a.dataset.sub}"]`).classList.add("opened"); }
    });
  });
  $$(".sblock .back-link").forEach(b => b.addEventListener("click", () => b.closest(".sblock").classList.remove("opened")));
  // featured image on the dark half while hovering a sub item
  $$(".submain-menu a").forEach(a => {
    a.addEventListener("mouseenter", () => { const img = $("img", featured); img.src = a.dataset.img; featured.classList.add("on"); });
    a.addEventListener("mouseleave", () => featured.classList.remove("on"));
  });
  // bottom "Filters" drawer inside the menu
  $$(".open-filters").forEach(b => b.addEventListener("click", () => b.parentElement.classList.add("open")));
  $$(".fiter-menu a").forEach(a => {
    const pick = e => {
      e.preventDefault();
      const block = a.closest(".filter-block");
      $$(".fiter-menu a", block).forEach(x => x.classList.toggle("active", x === a));
      $$(".filter-submenu", block).forEach(u => u.classList.toggle("show", u.dataset.group === a.dataset.group));
    };
    a.addEventListener("mouseenter", pick);
    a.addEventListener("click", pick);
  });

  /* ---------- search overlay ---------- */
  const so = $(".search-overlay");
  const sInput = $("input", so);
  const suggest = $(".suggest", so);
  function setSearch(open) {
    body.classList.toggle("search-opened", open);
    so.setAttribute("aria-hidden", !open);
    if (open) { setTimeout(() => sInput.focus(), 200); renderSuggest(""); }
  }
  function renderSuggest(q) {
    const items = D.products.filter(p => (p.name + " " + p.collection).toLowerCase().includes(q.toLowerCase())).slice(0, 6);
    suggest.innerHTML = (q ? "" : "<li>Popular</li>") + items.map(p => `<li><a href="product.html?p=${p.slug}">${p.name}</a></li>`).join("");
  }
  $(".search-btn").addEventListener("click", () => { setMenu(false); setSearch(!body.classList.contains("search-opened")); });
  sInput.addEventListener("input", () => renderSuggest(sInput.value));
  $$("[data-close]", so).forEach(e => e.addEventListener("click", () => setSearch(false)));

  addEventListener("keydown", e => { if (e.key === "Escape") { setMenu(false); setSearch(false); } });

  /* ---------- language dropdown ---------- */
  const lang = $(".lang");
  $("button", lang).addEventListener("click", e => { e.stopPropagation(); lang.classList.toggle("open"); });
  document.addEventListener("click", () => { lang.classList.remove("open"); $$(".sort.open").forEach(s => s.classList.remove("open")); });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("shown"); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  const observeAll = () => $$("[data-reveal]:not(.shown), .section-intro:not(.shown), .section-mosaic:not(.shown)").forEach(el => io.observe(el));

  /* ---------- carousels (scroll-snap + arrows) ---------- */
  function initCarousel(root) {
    const track = $(".track", root);
    const prev = $("[data-prev]", root), next = $("[data-next]", root);
    if (!track || !prev) return;
    const step = () => { const s = $(".slide", track); return s ? s.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) + 10 : 300; };
    const update = () => {
      prev.disabled = track.scrollLeft < 5;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 5;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
    next.addEventListener("click", () => track.scrollBy({ left: step() }));
    track.addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    update();
  }

  /* ---------- newsletter field ---------- */
  $$(".subscribe-form").forEach(f => {
    const field = $(".field", f), input = $("input[type=email]", f);
    input.addEventListener("input", () => field.classList.toggle("valid", input.checkValidity() && input.value));
  });

  /* ---------- cookie bar ---------- */
  const cb = $(".cookie-bar");
  if (cb && !localStorage.getItem("amaltas-cookies")) setTimeout(() => cb.classList.add("show"), 1200);
  $$("[data-cookie]").forEach(b => b.addEventListener("click", () => { localStorage.setItem("amaltas-cookies", b.dataset.cookie); cb.classList.remove("show"); }));

  /* ================= page: HOME ================= */
  const hero = $(".hero");
  if (hero) {
    const v = $("video", hero);
    const caps = $$(".captions span", hero);
    const cues = caps.map(c => parseFloat(c.dataset.at));
    const tick = () => {
      let i = 0; cues.forEach((t, k) => { if (v.currentTime >= t) i = k; });
      caps.forEach((c, k) => c.classList.toggle("on", k === i));
    };
    v.addEventListener("timeupdate", tick); tick();
    const mute = $(".i-link", hero);
    if (mute) {
      // the current hero clips carry no audio track: the toggle stays hidden until a video with sound is used
      if (hero.dataset.hasAudio !== "true") mute.hidden = true;
      mute.addEventListener("click", () => { v.muted = !v.muted; mute.classList.toggle("unmuted", !v.muted); });
    }
  }
  const ugcTrack = $("#community .track");
  if (ugcTrack) {
    ugcTrack.innerHTML = D.community.map(([img, who]) => `
      <a class="slide ugc" href="https://www.instagram.com/amaltashome/" target="_blank" rel="noopener">
        <img src="assets/img/community/${img}.jpg" alt="" loading="lazy">
        <svg class="type" viewBox="0 0 10 10" fill="currentColor"><rect x="1" y="1" width="8" height="8" rx="1" fill="none" stroke="currentColor"/><rect x="3" y="3" width="4" height="4"/></svg>
        <span class="who">${who}</span>
      </a>`).join("");
  }
  const roomsTrack = $("#rooms .track");
  if (roomsTrack) {
    roomsTrack.innerHTML = D.rooms.map(r => `
      <div class="slide"><a class="inspire-card" href="shop.html?cat=prints">
        <div class="img"><img src="${r.img}" alt="${r.title}" loading="lazy"></div><span class="cap u-line">${r.title}</span>
      </a></div>`).join("");
  }
  const collTrack = $("#collections .track");
  if (collTrack) {
    const seen = new Set();
    collTrack.innerHTML = D.products.filter(p => !seen.has(p.collection) && seen.add(p.collection)).concat(D.products.slice(0, 3)).map(p => `
      <div class="slide"><a class="inspire-card" href="product.html?p=${p.slug}">
        <div class="img"><img src="assets/img/products/${p.slug}-room.jpg" alt="${p.name}" loading="lazy"></div><span class="cap">Collection: ${p.collection === "The Prints of India" ? p.name : p.collection}</span>
      </a></div>`).join("");
  }
  const jGrid = $(".journal-grid");
  if (jGrid) {
    const n = +(jGrid.dataset.count || D.journal.length);
    jGrid.innerHTML = D.journal.slice(0, n).map(j => `
      <a class="journal-item" href="journal.html" data-reveal>
        <figure style="margin:0"><div class="img"><img src="${j.img}" alt="" loading="lazy"></div></figure>
        <h3 class="item-title">${j.title}</h3>
        <p class="excerpt">${j.excerpt}</p>
        <span class="more"><span class="u-line">Read more</span></span>
      </a>`).join("");
  }

  /* ================= page: SHOP ================= */
  const grid = $(".product-grid");
  if (grid) {
    const params = new URLSearchParams(location.search);
    const catKey = D.categories[params.get("cat")] ? params.get("cat") : "prints";
    const q = (params.get("q") || "").toLowerCase();
    const C = D.categories[catKey];
    $(".shop-head h1").textContent = q ? `Search: “${params.get("q")}”` : C.title;
    $(".shop-head .intro").textContent = q ? "" : C.intro;
    $(".breadcrumb .here").textContent = q ? "Search" : C.title;
    document.title = `${q ? "Search" : C.title} – Amaltas Home`;
    let list = q ? D.products.filter(p => (p.name + p.collection + p.category).toLowerCase().includes(q)) : D.products.filter(p => p.category === catKey);
    if (!list.length) list = D.products; // homewares has no items yet: show everything rather than an empty page
    let shot = "flat";
    const wishes = new Set(JSON.parse(localStorage.getItem("amaltas-wish") || "[]"));
    const draw = () => {
      grid.innerHTML = list.map(p => {
        const a = shot === "flat" ? "flat" : "room", b = shot === "flat" ? "room" : "flat";
        return `<div class="product-item" data-reveal>
          <button class="wish${wishes.has(p.slug) ? " on" : ""}" data-slug="${p.slug}" type="button" aria-label="Add ${p.name} to wishlist">${ICON.heart}</button>
          <a class="card" href="product.html?p=${p.slug}">
            <div class="img"><img src="assets/img/products/${p.slug}-${a}.jpg" alt="${p.name}" loading="lazy"><img class="alt" src="assets/img/products/${p.slug}-${b}.jpg" alt="" loading="lazy"></div>
            <h2 class="name">${p.name}</h2><span class="coll">${p.collection}</span>
          </a></div>`;
      }).join("");
      $$(".wish", grid).forEach(w => w.addEventListener("click", () => {
        wishes.has(w.dataset.slug) ? wishes.delete(w.dataset.slug) : wishes.add(w.dataset.slug);
        w.classList.toggle("on"); localStorage.setItem("amaltas-wish", JSON.stringify([...wishes]));
      }));
      observeAll();
    };
    draw();
    $$(".shot-toggle").forEach(t => t.addEventListener("click", () => {
      shot = t.dataset.shot; $$(".shot-toggle").forEach(x => x.classList.toggle("active", x === t)); draw();
    }));
    const sort = $(".sort");
    $("button", sort).addEventListener("click", e => { e.stopPropagation(); sort.classList.toggle("open"); });
    $$("li a", sort).forEach(a => a.addEventListener("click", e => {
      e.preventDefault(); $(".sort-label", sort).textContent = a.textContent;
      const k = a.dataset.sort;
      list = [...list].sort((x, y) => k === "az" ? x.name.localeCompare(y.name) : k === "za" ? y.name.localeCompare(x.name) : 0);
      draw();
    }));
    const fBtn = $(".filters-toggle"), fPanel = $(".filters-panel");
    fBtn.addEventListener("click", () => { fPanel.classList.toggle("open"); fBtn.classList.toggle("open"); });
    $$(".filters-panel .groups a").forEach(a => a.addEventListener("click", e => {
      e.preventDefault();
      $$(".filters-panel .groups a").forEach(x => x.classList.toggle("active", x === a));
      $$(".filters-panel .options").forEach(o => o.classList.toggle("show", o.dataset.group === a.dataset.group));
    }));
  }

  /* ================= page: PRODUCT ================= */
  const pa = $(".product-area");
  if (pa) {
    const slug = new URLSearchParams(location.search).get("p");
    const p = D.products.find(x => x.slug === slug) || D.products[0];
    const C = D.categories[p.category];
    document.title = `${p.name} – Amaltas Home`;
    $("#header").style.setProperty("--bgColor", p.accent); // header takes the product colour once scrolled, as on the reference
    $(".p-ref").textContent = `Ref. ${p.ref}`;
    $(".p-name").textContent = p.name;
    $(".p-price").textContent = `${p.price.toFixed(2)} ${D.currency}/sample`;
    $(".p-cat").textContent = C.title;
    $(".p-desc").textContent = p.desc;
    $(".p-coll").textContent = p.collection;
    $(".crumb-cat").textContent = C.title; $(".crumb-cat").href = `shop.html?cat=${p.category}`;
    $(".crumb-here").textContent = p.name;
    const imgs = [`${p.slug}-flat.jpg`, `${p.slug}-room-lg.jpg`];
    const slides = $(".slides");
    slides.innerHTML = imgs.map((f, i) => `<img src="assets/img/products/${f}" alt="${p.name}${i ? " in a room" : ""}">`).join("");
    let idx = 0;
    const prev = $(".product-images .prev"), next = $(".product-images .next"), counter = $(".product-images .counter");
    const go = i => {
      idx = Math.max(0, Math.min(imgs.length - 1, i));
      slides.style.transform = `translateX(${-idx * 100}%)`;
      prev.disabled = idx === 0; next.disabled = idx === imgs.length - 1;
      counter.textContent = `${idx + 1} of ${imgs.length} images`;
    };
    prev.addEventListener("click", () => go(idx - 1)); next.addEventListener("click", () => go(idx + 1));
    go(0);
    // swatches = the other designs, so the page doubles as a colourway picker
    $(".swatches").innerHTML = D.products.filter(x => x.category === p.category || x.slug === p.slug).map(x =>
      `<a href="product.html?p=${x.slug}" class="${x.slug === p.slug ? "active" : ""}" title="${x.name}"><span style="background-image:url(assets/img/products/${x.slug}-flat.jpg)"></span></a>`).join("");
    const wl = $(".wish-link");
    const wishes = new Set(JSON.parse(localStorage.getItem("amaltas-wish") || "[]"));
    wl.classList.toggle("on", wishes.has(p.slug));
    wl.addEventListener("click", () => { wishes.has(p.slug) ? wishes.delete(p.slug) : wishes.add(p.slug); wl.classList.toggle("on"); localStorage.setItem("amaltas-wish", JSON.stringify([...wishes])); });
    $(".colourways .track").innerHTML = D.products.filter(x => x.slug !== p.slug).map(x => `
      <a class="slide" href="product.html?p=${x.slug}"><div class="img"><img src="assets/img/products/${x.slug}-flat.jpg" alt="" loading="lazy"></div><div class="nm">${x.name}</div></a>`).join("");
    $(".section-room img").src = `assets/img/products/${p.slug}-room-lg.jpg`;
    addEventListener("load", () => setTimeout(() => body.classList.add("loaded"), 150));
  }

  $$(".carousel, .colourways").forEach(initCarousel);
  observeAll();
  if (!pa) body.classList.add("loaded");
})();
