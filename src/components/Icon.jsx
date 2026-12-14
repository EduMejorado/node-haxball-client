// An icon in the client's style: a glyph of its icon font (fontello, mostly Entypo) or, for the Entypo
// icons the font lacks, the same Entypo glyph as an inline SVG (.svg-icon: 1em, current text color).
// Plugins pick one by name with app.addButton({ icon }).
//
// Entypo by Daniel Bruce (www.entypo.com), CC BY-SA 4.0; paths from github.com/fontello/entypo.

// The font's glyphs (src/assets/css/fontello.css).
const FONT_ICONS = new Set([
  "volume-down", "heart", "cog", "cancel", "star", "star-empty", "play", "stop", "pause", "lock", "lock-open",
  "left-dir", "right-dir", "up-dir", "down-dir", "link", "award", "ok", "attention", "block", "shuffle", "cw",
  "logout", "login", "plus", "to-start", "volume-off", "volume-up", "crown", "menu", "circle", "help",
  "heart-empty", "user",
]);

// [width, path] on Entypo's 1000-unit grid.
const SVG_ICONS = {
  list: [700, "M100 650q20 0 35 15t15 35 -15 35 -35 15l-50 0q-20 0 -35 -15t-15 -35 14 -35 36 -15l50 0zm0 -200q20 0 35 15t15 35 -15 35 -35 15l-50 0q-20 0 -35 -15t-15 -35 14 -35 36 -15l50 0zm0 -200q20 0 35 15t15 35 -15 35 -35 15l-50 0q-20 0 -35 -15t-15 -35 14 -35 36 -15l50 0zm200 100q-20 0 -35 -15t-15 -35 15 -35 35 -15l350 0q22 0 36 15t14 35 -15 35 -35 15l-350 0zm350 100q22 0 36 15t14 35 -15 35 -35 15l-350 0q-20 0 -35 -15t-15 -35 15 -35 35 -15l350 0zm0 200q22 0 36 15t14 35 -15 35 -35 15l-350 0q-20 0 -35 -15t-15 -35 15 -35 35 -15l350 0z"],
  "popup": [800, "M700 100q42 0 71 29t29 71l0 400q0 40 -29 70t-71 30l-400 0q-40 0 -70 -30t-30 -70l0 -402q0 -40 29 -69t71 -29l400 0zm0 500l0 -400l-400 0l0 400l400 0zm-600 -100l0 300l300 0l0 100l-300 0q-40 0 -70 -30t-30 -70l0 -300l100 0z"],
  "fast-forward": [880, "M866 476q14 10 14 24t-14 22l-372 248q-22 14 -37 6t-15 -36l0 -482q0 -28 15 -36t37 6zm-454 0q14 10 14 24t-14 22l-360 248q-20 14 -36 6t-16 -36l0 -482q0 -28 16 -36t36 6z"],
  "right-circled": [920, "M0 500q0 -190 135 -325t325 -135 325 135 135 325 -135 325 -325 135 -325 -135 -135 -325zm820 0q0 -150 -105 -255t-255 -105q-148 0 -254 105t-106 255q0 148 106 254t254 106q150 0 255 -106t105 -254zm-552 -90l204 0l0 -114l190 204 -190 202l0 -112l-204 0l0 -180z"],
  target: [860, "M430 70q178 0 304 126t126 304 -126 304 -304 126 -304 -126 -126 -304 126 -304 304 -126zm36 778q124 -14 212 -102t100 -212l-192 0l0 -70l192 0q-12 -124 -100 -212t-212 -102l0 194l-70 0l0 -194q-124 14 -213 102t-101 212l194 0l0 70l-194 0q12 124 101 212t213 102l0 -194l70 0l0 194z"],
  users: [1000, "M1000 940l-224 0l0 -150q0 -54 -30 -81t-154 -89q40 -30 40 -84 0 -16 -13 -33t-19 -51q-2 -8 -14 -16t-14 -42q0 -24 12 -30 -6 -34 -8 -60 -4 -38 23 -78t95 -40 96 40 24 78l-8 60q12 6 12 30 -2 34 -14 42t-14 16q-6 34 -19 51t-13 33q0 42 21 66t77 48q112 46 130 80 6 8 9 61t5 101l0 48zm-488 -262q182 78 182 124l0 138l-694 0l0 -184q0 -44 84 -78 76 -32 104 -64t28 -88q0 -20 -19 -44t-25 -68q-2 -10 -18 -22t-20 -56q0 -14 3 -23t7 -13l4 -2q-6 -46 -10 -82 -4 -50 33 -103t127 -53 127 53 33 103l-10 82q14 8 14 38 -4 44 -20 56t-18 22q-6 44 -25 68t-19 44q0 56 28 88t104 64z"],
  pencil: [780, "M718 170q32 32 47 64t15 48l0 16l-252 252 -290 288 -238 52 50 -240 290 -288 252 -252q54 -12 126 60zm-494 640l24 -24q-2 -44 -52 -94 -22 -22 -45 -35t-35 -13l-14 -2 -22 24 -18 80q28 16 46 34 24 24 36 48z"],
};

export default function Icon({ name }) {
  const svg = SVG_ICONS[name];
  if (svg) {
    const [width, d] = svg;
    return (
      <svg className="svg-icon entypo" viewBox={`0 0 ${width} 1000`} aria-hidden="true">
        <path d={d} />
      </svg>
    );
  }
  return FONT_ICONS.has(name) ? <i className={`icon-${name}`} /> : null;
}
