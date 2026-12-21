/* MEIN ENNSTAL — Bilingual Toggle (DE/EN), Rotator, Reveal & Lightbox */
(function () {
  const EN = {
    "nav-changelog": "Changelog",
    "cl-kicker": "Changelog",
    "cl-title": "What's next. What's done.",
    "cl-copy": "The development plan and every milestone of Mein Ennstal so far, at a glance.",
    "next-title": "Coming next",
    "n1": "<strong>Smooth frame rate:</strong> pin down stutters on fixed test routes, add a toggleable FPS counter and a repeatable test drive. Target: 60 FPS, stable 30 FPS on weaker devices — without sacrificing graphics.",
    "n2": "<strong>Dedicated mayor mode:</strong> “Freies Spiel” becomes “Bürgermeister”, with direct entry, clear task guidance (place, cost, deadline, consequences) and a new control bar with six areas.",
    "n3": "<strong>Visible construction phases:</strong> the first job is renewing a road section — award the contract, watch the site with barriers and detours, inspect the handover.",
    "n4": "<strong>Simpler “Mein Leben”:</strong> health, hunger, thirst, energy and hygiene clearly readable at the edge; continue and new life offered separately.",
    "n5": "<strong>More townscape:</strong> bring the remaining streets of Admont, Hall and Weng up to the detail of the Traube and Schulstraße.",
    "v31-date": "Dec 21, 2026",
    "v31-h": "Version 31 · current",
    "v31-1": "Two separate game modes, “Mein Leben” and “Freies Spiel”, with their own saves.",
    "v31-2": "First vehicle: Puch Maxi S or VW Golf II Pasadena, with insurance, registration and custom plates.",
    "v31-3": "3D resolution presets: Automatic, 4K UHD and Economy.",
    "v31-4": "New game guide and development plan for frame rate, mayor mode and construction phases.",
    "m18-h": "Traube, Hall fire station & Hall 473",
    "m18-date": "Dec 18, 2026",
    "m18-1": "Hall 473 shopping row with playable clothes fitting at NKD.",
    "m18-2": "Hall fire station with moving bay doors and emergency runs from six call-outs.",
    "m18-3": "Hotel die Traube with walkable beer garden, guests with their own faces and hotel parking.",
    "m18-4": "Abbey church towers with new clocks, seven-bay town hall, crisper HDR edges.",
    "older": "Earlier milestones",
    "m17-h": "Abbey courtyards, shops & waste collection",
    "m17-date": "Dec 17, 2026",
    "m17-1": "Both abbey courtyards, abbey cellar, nursery, Haarschmiede and Café Wagner.",
    "m17-2": "Regional waste collection with a crew and 24 collection points.",
    "m17-3": "1,715 roofs fitted to laser data, 234 cadastre buildings added.",
    "m16-h": "Landscape from open data",
    "m16-date": "Dec 16, 2026",
    "m16-1": "Meadows and forest from open land-use and elevation data, farms in Aigen, castle slope and toboggan run.",
    "m16-2": "More daily life, weather and vehicle damage.",
    "m15-h": "4K, lanes & storms",
    "m15-date": "Dec 15, 2026",
    "m15-1": "4K output, town relief, new building models, parking, dents and storms.",
    "m15-2": "Side lanes, street lighting, Marienpark and Kreuzberg.",
    "m14-h": "Project start in Admont",
    "m14-date": "Dec 14, 2026",
    "m14-1": "First playable Admont with town data, paths and driving physics.",
    "m14-2": "Enns bridge, schools, indoor pool, banks, shops, beer gardens and HDR lighting.",
    "m14-3": "Town traffic with eight body styles, passengers, errands and emergency runs.",
    "title": "MEIN ENNSTAL — 3D Municipal & Life Simulation in the Browser",
    "meta-desc": "Mein Ennstal (Version 31) — a private passion project by Thomas Fröschl: 3D municipal & life simulation for Admont, Hall, and all 29 municipalities in Bezirk Liezen. 100% local & offline in WebGL 2.",
    "skip": "Skip to content",
    "nav-overview": "Overview",
    "nav-modes": "Modes",
    "nav-explore": "Explore",
    "nav-gallery": "Gallery",
    "nav-credits": "Credits",
    "hero-kicker": "PASSION PROJECT · VERSION 31 · ADMONT & BEZIRK LIEZEN",
    "hero-tagline": "3D municipal & life simulation in the browser",
    "hero-promise": "100% local. 100% offline. Built on real Styrian open geodata.",
    "rot-1": "29 municipalities in Bezirk Liezen · 39 walkable areas",
    "rot-2": "Drive through the Ennstal on a Puch Maxi S or VW Golf II Pasadena",
    "rot-3": "Admont Abbey, Hotel die Traube, Hall Fire Station & snowplow winter service in WebGL 2",
    "rot-4": "No server, no subscription — just open locally in your browser",
    "stat-1": "Municipalities in Bezirk Liezen",
    "stat-2": "Walkable areas",
    "stat-3": "Overland route (B 146 / B 320)",
    "stat-4": "Local & offline (WebGL 2)",
    "hero-fig": "Admont Abbey & Ennstal panorama — Version 31 in Chromium (UI hidden)",
    "hero-zoom": "Click to enlarge",
    "ov-kicker": "The Project",
    "ov-title": "Admont, Hall, and the whole Ennstal — right in the browser.",
    "ov-lede-1": "Mein Ennstal is a private passion project by Thomas Fröschl (Ennstal / Liezen, Austria). The first round begins in June 2026 in Admont and Hall and expands across all 29 municipalities of Bezirk Liezen.",
    "ov-lede-2": "The entire 3D world runs locally in any modern browser with WebGL 2 — no internet connection, no local server, no cloud account. Terrain, roads, buildings, and land parcels are derived from real Styrian open geodata.",
    "modes-kicker": "Two Separate Game Modes",
    "modes-title": "Live as a citizen — or run the municipality.",
    "modes-copy": "Version 31 splits life simulation and municipal management into two clean, independent save modes that you can switch between anytime.",
    "m1-tag": "Mode 01 · Citizen",
    "m1-title": "Mein Leben (My Life)",
    "m1-lead": "Create your own adult character and wake up Monday morning in your apartment in Süd-Hall — no admin privileges, just everyday Ennstal life.",
    "m1-b1": "<strong>Style & Shops:</strong> Try on and buy clothes in the mirror at <strong>NKD Hall 473</strong> or <strong>Carla Admont</strong>, and get a haircut at <strong>Haarschmiede</strong>.",
    "m1-b2": "<strong>First Vehicle:</strong> Choose a <strong>Puch Maxi S</strong> or a <strong>VW Golf II Pasadena</strong> — complete with insurance, registration at GRAWE, custom license plates, refueling, tire changes, and repair shop.",
    "m1-b3": "<strong>Work & Overland:</strong> Attend job interviews, work shifts in local businesses, manage your bank account, and take the <strong>24.7 km</strong> overland route along B 146 / B 320.",
    "m2-tag": "Mode 02 · Mayor & Sandbox",
    "m2-title": "Freies Spiel & Mayor Mode",
    "m2-lead": "Take charge at the municipal office, explore all 39 walkable areas freely, and shape local community life.",
    "m2-b1": "<strong>Municipal Office:</strong> Manage the municipal budget, apartments, taxes, and incoming citizen mail & requests.",
    "m2-b2": "<strong>Festivals & Seasons:</strong> Host local events like <strong>Kirtag</strong>, <strong>Bierzelt</strong>, and the December <strong>Advent Market</strong>.",
    "m2-b3": "<strong>Roadmap Ahead:</strong> Dedicated “Mayor” role naming, redesigned control bar, and visible multi-stage construction phases are next on the development plan.",
    "exp-kicker": "World & Atmosphere",
    "exp-title": "Familiar places, changing seasons, real routines.",
    "exp-copy": "From summer cake in the beer garden to snowplow shifts at midnight — every corner of Admont and Hall is built with local detail.",
    "r1-t": "Admont Abbey & Stiftskirche",
    "r1-p": "Walkable collegiate church with the Stammelkrippe nativity scene, monastery garden, and December Christmas tree with festive light projection.",
    "r2-t": "Hotel Café die Traube & Town Center",
    "r2-p": "Red umbrellas in the Gastgarten with individual guest faces, town hall, Park Gesäuse, Sparkasse, and winter scarves & knitted hats when it snows.",
    "r3-t": "Hall, Enns Bridge & Schloss Röthelstein",
    "r3-p": "Cross the turquoise Enns river toward the Gesäuse peaks, visit NKD Hall 473, stroll past autumn-colored Schloss Röthelstein, or hit the Bichlbach toboggan run.",
    "r4-t": "Feuerwehr Hall & Emergency Runs",
    "r4-p": "Detailed Hall fire station with moving glass bay doors and active emergency dispatches for fire brigade, ambulance, and police.",
    "r5-t": "Winter Service & Day-Night Cycle",
    "r5-p": "Clear snowy streets in the orange winter service snowplow under streetlights and December Christmas decorations, with full day-to-night lighting.",
    "r6-t": "100% Local WebGL 2 Engine",
    "r6-p": "WASD movement, mouse look, 3 camera perspectives (outer, eye-level, shoulder), aerial overview map, and 24.7 km guided regional drives — completely offline.",
    "gal-kicker": "Screenshots · Version 31",
    "gal-title": "A walk through Admont & Hall.",
    "gal-copy": "All 10 captures come straight from the running browser build (Version 31 in Chromium, UI hidden). Click any screenshot to inspect it full size.",
    "s01": "Hotel Café die Traube & Admont Church Tower",
    "s02": "In the Traube Gastgarten with view of Rathaus & Park Gesäuse",
    "s03": "Stiftskirche Admont — twin spires",
    "s04": "Admont Abbey & Ennstal valley panorama",
    "s05": "Enns Bridge looking toward the Gesäuse mountains",
    "s06": "Shopping in Hall 473 — NKD & Hairdresser",
    "s07": "Advent night & light projection at Admont Abbey",
    "s08": "Feuerwehr Hall fire station with bay doors",
    "s09": "Schloss Röthelstein in autumn colors",
    "s10": "Nighttime snowplow winter service in Admont",
    "cred-kicker": "Geodata & Attribution",
    "cred-title": "Open data & asset sources.",
    "cred-note-1": "The captures show the running game in Chromium with the user interface hidden. Buildings, terrain, and characters are in-game representations; individual details are approximated.",
    "cred-note-2": "“Mein Ennstal” · Scenes from the game world · Processed geodata © OpenStreetMap contributors (ODbL 1.0), © basemap.at, Land Steiermark, BEV, and Agrarmarkt Austria (CC BY 4.0). Terrain partly from Mapzen Terrain Tiles.",
    "c1-t": "OpenStreetMap Contributors",
    "c1-p": "Processed map & road geodata (ODbL 1.0)",
    "c2-t": "basemap.at",
    "c2-p": "Orthophotos & basemap (CC BY 4.0)",
    "c3-t": "Land Steiermark",
    "c3-p": "ALS Digital Elevation Models (OGD, CC BY 4.0)",
    "c4-t": "BEV — Federal Office of Metrology and Surveying",
    "c4-p": "Austrian Cadastre (CC BY 4.0)",
    "c5-t": "Agrarmarkt Austria (AMA)",
    "c5-p": "INVEKOS Agricultural Parcels Austria 2026-1 (CC BY 4.0)",
    "c6-t": "Mapzen Terrain Tiles",
    "c6-p": "DGM Austria (CC BY 3.0 AT), EU-DEM / Copernicus (EU), ETOPO1 (NOAA), GMTED2010 & SRTM (USGS)",
    "c7-t": "Poly Haven",
    "c7-p": "Materials and skies (CC0)",
    "c8-t": "MakeHuman Community",
    "c8-p": "Base character models",
    "footer-place": "Thomas Fröschl · Ennstal / Liezen, Austria",
    "footer-note": "Private passion project · No commercial affiliation"
  };

  // Save original German texts from DOM
  const DE = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    DE[el.getAttribute("data-i18n")] = el.innerHTML;
  });
  DE["title"] = document.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) DE["meta-desc"] = metaDesc.getAttribute("content") || "";

  function applyLang(lang) {
    const isEn = lang === "en";
    document.documentElement.lang = isEn ? "en" : "de";
    document.documentElement.setAttribute("data-lang", isEn ? "en" : "de");
    document.title = isEn ? EN["title"] : DE["title"];
    if (metaDesc) metaDesc.setAttribute("content", isEn ? EN["meta-desc"] : DE["meta-desc"]);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      const val = isEn ? EN[k] : DE[k];
      if (typeof val === "string") el.innerHTML = val;
    });

    document.querySelectorAll(".lang-switch button").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === (isEn ? "en" : "de") ? "true" : "false");
    });

    try { localStorage.setItem("ennstal-lang", isEn ? "en" : "de"); } catch (e) {}
  }

  // Init language
  const initialLang = document.documentElement.getAttribute("data-lang") || "de";
  applyLang(initialLang);

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang")));
  });

  // Hero Rotator
  const rotLines = Array.from(document.querySelectorAll(".rotator .line"));
  if (rotLines.length > 0) {
    let idx = 0;
    rotLines[0].classList.add("is-active");
    setInterval(() => {
      rotLines[idx].classList.remove("is-active");
      idx = (idx + 1) % rotLines.length;
      rotLines[idx].classList.add("is-active");
    }, 3600);
  }

  // Scroll Reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  const lbCount = document.getElementById("lightbox-count");
  const triggers = Array.from(document.querySelectorAll("[data-shot-index]"));

  const shots = Array.from(document.querySelectorAll(".gallery .shot")).map((fig) => {
    const img = fig.querySelector("img");
    const capEl = fig.querySelector("[data-i18n]");
    return {
      src: img ? img.getAttribute("src") : "",
      capEl: capEl,
    };
  });

  let currentShot = 0;

  function renderLightbox(i) {
    currentShot = (i + shots.length) % shots.length;
    const item = shots[currentShot];
    lbImg.src = item.src;
    const captionText = item.capEl ? item.capEl.textContent : "";
    lbImg.alt = captionText;
    lbCap.textContent = captionText;
    lbCount.textContent = (currentShot + 1) + " / " + shots.length;
  }

  function openLightbox(i) {
    renderLightbox(i);
    lb.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-shot-index"), 10) || 0;
      openLightbox(idx);
    });
  });

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => renderLightbox(currentShot - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => renderLightbox(currentShot + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightbox(currentShot - 1);
    if (e.key === "ArrowRight") renderLightbox(currentShot + 1);
  });
})();
