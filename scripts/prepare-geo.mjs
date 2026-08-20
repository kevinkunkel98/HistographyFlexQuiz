// Build-time only: turns world-atlas TopoJSON into static SVG path data
// consumed by the app at runtime. Run with `npm run prepare-geo`.
import { feature, mesh } from "topojson-client";
import { geoEquirectangular, geoPath, geoIdentity } from "d3-geo";
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const worldAtlas50 = await import("world-atlas/countries-50m.json", {
  with: { type: "json" },
}).then((m) => m.default);
const worldAtlas110 = await import("world-atlas/countries-110m.json", {
  with: { type: "json" },
}).then((m) => m.default);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "src", "data", "generated");
mkdirSync(dataDir, { recursive: true });

const countriesFC = feature(worldAtlas50, worldAtlas50.objects.countries);
// Coarser resolution for the full-world backdrop map: it's decorative, so a
// small file beats extra coastline detail nobody will zoom in on.
const worldLandFC = feature(worldAtlas110, worldAtlas110.objects.countries);

// --- 1. Full world landmass silhouette, fixed equirectangular projection ---
// Matches the lat/lon -> xy math used at runtime in src/lib/geo.ts so dots
// line up with the coastlines.
const WORLD_W = 1000;
const WORLD_H = 500;
const worldProjection = geoEquirectangular()
  .scale(WORLD_W / (2 * Math.PI))
  .translate([WORLD_W / 2, WORLD_H / 2]);
const worldPathGen = geoPath(worldProjection);
const worldPath = worldPathGen(worldLandFC);

writeFileSync(
  path.join(dataDir, "world-land.json"),
  JSON.stringify({ viewBox: `0 0 ${WORLD_W} ${WORLD_H}`, path: worldPath }, null, 0)
);

// --- 2. Per-country isolated border silhouettes, own fitted viewBox ---
const CURATED = {
  "840": "us", "124": "ca", "484": "mx", "076": "br", "032": "ar",
  "826": "gb", "250": "fr", "276": "de", "724": "es", "380": "it",
  "620": "pt", "528": "nl", "756": "ch", "752": "se", "578": "no",
  "246": "fi", "616": "pl", "300": "gr", "792": "tr", "643": "ru",
  "804": "ua", "818": "eg", "566": "ng", "710": "za", "404": "ke",
  "504": "ma", "682": "sa", "364": "ir", "368": "iq", "356": "in",
  "156": "cn", "392": "jp", "410": "kr", "704": "vn", "764": "th",
  "360": "id", "036": "au", "554": "nz", "608": "ph", "586": "pk",
  "376": "il", "231": "et", "152": "cl", "604": "pe", "170": "co",
  "192": "cu", "372": "ie", "040": "at", "056": "be", "208": "dk",
  "352": "is", "348": "hu", "203": "cz", "642": "ro", "688": "rs",
  "191": "hr", "440": "lt", "012": "dz", "788": "tn", "288": "gh",
  "834": "tz", "050": "bd", "458": "my", "702": "sg", "496": "mn",
  "524": "np", "400": "jo", "422": "lb", "862": "ve", "858": "uy",
};

const SIL_SIZE = 300;
const borders = {};
for (const feat of countriesFC.features) {
  const iso2 = CURATED[feat.id];
  if (!iso2) continue;
  const projection = geoIdentity().reflectY(true).fitSize([SIL_SIZE, SIL_SIZE], feat);
  const pathGen = geoPath(projection);
  borders[iso2] = { viewBox: `0 0 ${SIL_SIZE} ${SIL_SIZE}`, path: pathGen(feat) };
}

writeFileSync(path.join(dataDir, "borders.json"), JSON.stringify(borders, null, 0));

console.log(`world-land.json written (${worldPath.length} chars)`);
console.log(`borders.json written: ${Object.keys(borders).length}/${Object.keys(CURATED).length} countries`);
const missing = Object.values(CURATED).filter((iso2) => !borders[iso2]);
if (missing.length) console.warn("MISSING borders for:", missing);
