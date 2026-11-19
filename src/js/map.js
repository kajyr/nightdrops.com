// Dive-site map.
// - /scuba: Leaflet is loaded by the layout; every `.map` element initialises on load.
// - home: `[data-dive-map]` initialises on demand when reveal.js dispatches
//   `divemap:show`; Leaflet is injected only then.
(function () {
  const maxZoom = 15;
  const LEAFLET_CSS = {
    href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
    integrity: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=",
  };
  const LEAFLET_JS = {
    src: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js",
    integrity: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=",
  };

  let leafletPromise;
  function loadLeaflet() {
    if (window.L) return Promise.resolve();
    if (!leafletPromise) {
      leafletPromise = new Promise((resolve, reject) => {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = LEAFLET_CSS.href;
        link.integrity = LEAFLET_CSS.integrity;
        link.crossOrigin = "anonymous";
        document.head.appendChild(link);

        const script = document.createElement("script");
        script.src = LEAFLET_JS.src;
        script.integrity = LEAFLET_JS.integrity;
        script.crossOrigin = "anonymous";
        script.onload = () => resolve();
        script.onerror = () => reject(new Error("Leaflet failed to load"));
        document.head.appendChild(script);
      });
    }
    return leafletPromise;
  }

  let locationsPromise;
  function loadLocations() {
    if (!locationsPromise) {
      locationsPromise = fetch("/api/dives.json")
        .then(res => res.json())
        .catch(err => {
          console.error("Failed to load dives data:", err);
          return [];
        });
    }
    return locationsPromise;
  }

  function setup(element, locations) {
    const lat = Number(element.dataset.lat);
    const lng = Number(element.dataset.lng);
    const zoom = Number(element.dataset.startZoom);

    const map = L.map(element, { maxZoom, minZoom: 3 }).setView([lat, lng], zoom);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    // Avio pins (colour comes from CSS so it follows the theme), with accessible labels
    for (const loc of locations) {
      const label = `${loc.site}, ${loc.place}, ${loc.country}`;
      const marker = L.circleMarker([loc.lat, loc.lng], {
        radius: 6,
        weight: 2,
        fillOpacity: 0.85,
        className: "dive-pin",
      }).addTo(map);
      marker.bindTooltip(label);
      const path = marker.getElement();
      if (path) {
        path.setAttribute("role", "img");
        path.setAttribute("aria-label", label);
      }
    }

    return map;
  }

  const maps = new WeakMap();

  async function show(element) {
    const existing = maps.get(element);
    if (existing) {
      if (existing !== "pending") existing.invalidateSize();
      return;
    }
    maps.set(element, "pending");
    try {
      const [, locations] = await Promise.all([loadLeaflet(), loadLocations()]);
      const fallback = element.querySelector("[data-map-fallback]");
      if (fallback) fallback.remove();
      const map = setup(element, Array.isArray(locations) ? locations : []);
      maps.set(element, map);
      requestAnimationFrame(() => map.invalidateSize());
    } catch (err) {
      console.error(err);
      maps.delete(element);
    }
  }

  document.addEventListener("divemap:show", e => show(e.detail.container));

  // Eager initialisation (e.g. /scuba)
  for (const element of document.querySelectorAll(".map")) show(element);
})();
