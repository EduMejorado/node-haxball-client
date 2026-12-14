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
  hourglass: [560, "M560 228q0 44 -48 96t-97 99 -49 77 49 76 97 97 48 97l0 118q0 34 -86 73t-194 39 -194 -39 -86 -73l0 -118q0 -46 48 -97t97 -97 49 -76 -49 -77 -97 -99 -48 -96l0 -118q0 -32 87 -71t193 -39 193 39 87 71l0 118zm-482 -112l-18 14q-4 8 4 14 92 52 216 52 132 0 220 -50 14 -10 -16 -30 -96 -54 -202 -54 -120 0 -204 54zm228 384q0 -18 4 -33t18 -33 20 -25 31 -31 29 -28q92 -92 92 -122l2 -50q-100 54 -222 54t-222 -54l4 50q0 32 90 122 6 6 22 21t23 22l19 19t17 21 11 20 9 23 3 24q0 10 -1 19t-6 18 -8 16 -11 17l-12 15t-15 16 -16 15 -18 16 -17 16q-90 90 -90 122l0 66q8 -4 66 -23t92 -43 34 -58q0 -30 26 -30t26 30q0 34 33 58t94 43 67 23l0 -66q0 -30 -92 -122 -4 -4 -21 -20t-22 -21 -18 -19 -18 -22 -12 -20 -9 -23 -2 -23z"],
  gauge: [1000, "M406 672q34 -56 214 -284t194 -220q12 6 -96 278t-138 326q-50 86 -136 36t-38 -136zm94 -380q-168 0 -284 127t-116 311q0 30 2 46 2 22 -12 37t-34 17 -36 -12 -18 -34q0 -8 -1 -26t-1 -28q0 -226 145 -382t355 -156q72 0 134 18l-70 86q-40 -4 -64 -4zm362 62q138 154 138 376 0 38 -2 56 -2 20 -16 33t-34 13l-4 0q-22 -4 -35 -20t-11 -36q2 -14 2 -46 0 -150 -80 -268 6 -14 20 -51t22 -57z"],
  target: [860, "M430 70q178 0 304 126t126 304 -126 304 -304 126 -304 -126 -126 -304 126 -304 304 -126zm36 778q124 -14 212 -102t100 -212l-192 0l0 -70l192 0q-12 -124 -100 -212t-212 -102l0 194l-70 0l0 -194q-124 14 -213 102t-101 212l194 0l0 70l-194 0q12 124 101 212t213 102l0 -194l70 0l0 194z"],
  video: [980, "M980 250l-100 0l0 100l100 0l0 100l-100 0l0 100l100 0l0 100l-100 0l0 100l100 0l0 60q0 16 -12 28t-28 12l-900 0q-16 0 -28 -12t-12 -28l0 -60l100 0l0 -100l-100 0l0 -100l100 0l0 -100l-100 0l0 -100l100 0l0 -100l-100 0l0 -60q0 -18 12 -29t28 -11l900 0q16 0 28 11t12 29l0 60zm-600 400l250 -150 -250 -150l0 300z"],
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
