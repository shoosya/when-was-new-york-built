// Shared CARTO basemap for every map page.
//
// The API key lives in the BASEMAPS_APIKEY repository secret, not in git. The
// deploy workflow (.github/workflows/deploy-pages.yml) replaces the placeholder
// below with the real key when it publishes the site. When you open the page
// locally the placeholder is still here, so we fall back to CARTO's keyless
// tile URL — fine for development.
const BASEMAP_KEY = "__BASEMAPS_APIKEY__";

const BASEMAP_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a> · Data: <a href="https://www.nyc.gov/content/planning/pages/resources?search=pluto#datasets">NYC PLUTO</a> (26v1)';

function addBasemap(map) {
  const hasKey = !BASEMAP_KEY.startsWith("__");
  const url = hasKey
    ? `https://basemaps.cartocdn.com/rastertiles/light_all/{z}/{x}/{y}{r}.png?key=${BASEMAP_KEY}`
    : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
  return L.tileLayer(url, {
    attribution: BASEMAP_ATTRIBUTION,
    subdomains: "abcd",
    maxZoom: 19,
  }).addTo(map);
}
