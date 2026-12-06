// Every tuning number and colour in one place. The stage is a fixed 1280 by 480
// newspaper page; the renderer scales it to the window, so no rule below depends
// on the screen size.

export const STAGE = { width: 1280, height: 480 };

/** Words in one shift: three editions of five, and the last word is the headline. */
export const ROUNDS = 15;
/** Misprints that slip through before the edition is recalled. */
export const LIVES = 3;
/** How many of the first fourteen rounds show a clean word (no error): the traps. */
export const CLEAN_ROUNDS = 3;

/** The three editions: name, the rounds they cover, seconds on the press clock. */
export const EDITIONS = [
  { name: 'MORNING', first: 0, last: 4, seconds: 20 },
  { name: 'AFTERNOON', first: 5, last: 9, seconds: 16 },
  { name: 'NIGHT', first: 10, last: 13, seconds: 12 },
];
/** Seconds on the press clock for the headline (round 15). */
export const HEADLINE_SECONDS = 18;

/** Seconds on the press clock for each round, from the editions above. */
export const ROUND_SECONDS = [20, 20, 20, 20, 20, 16, 16, 16, 16, 16, 12, 12, 12, 12, 18];

/** The edition a round belongs to. */
export function editionFor(round) {
  for (const edition of EDITIONS) {
    if (round >= edition.first && round <= edition.last) return edition;
  }
  return EDITIONS[EDITIONS.length - 1];
}

/** Points for a fix: 100 flat (150 for a double error) plus up to 100 for speed,
    plus 10 per step of the combo, then the streak multiplier. */
export const SCORE = { base: 100, doubleBase: 150, timeBonus: 100, comboStep: 10 };
/** Streak multiplier: the 3rd fix in a row pays double, the 5th triple. */
export const STREAK = { doubleAt: 3, tripleAt: 5 };

/** Tools on the proofreader's desk: how many uses each shift starts with. */
export const TOOLS = { magnifier: 2, coffee: 2, redpen: 1 };
/** Seconds a coffee adds to the press clock. */
export const COFFEE_SECONDS = 8;
/** A red-pen fix pays half the points the round would have paid. */
export const REDPEN_FRACTION = 0.5;

/** Seconds a fix or a misprint stays on screen before the next word. */
export const FEEDBACK_SECONDS = 2.0;

export const PALETTE = {
  paper: '#f6efdd',
  paperDark: '#ece1c6',
  ink: '#211a13',
  muted: '#6b5d45',
  rule: '#211a13',
  red: '#b3271e',
  blue: '#2c5aa0',
  green: '#2e7d32',
  gold: '#9a7414',
  tile: '#fffaf0',
  tileEdge: '#c9b98d',
  stamp: '#b3271e',
};

export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
export const FONT_BODY = 'Georgia, "Times New Roman", serif';
export const FONT_TYPE = '"Courier New", Courier, monospace';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'stop-the-presses.best';

/** The rank a shift earns, by score. A perfect shift pays about 11,100; a
    careful one at half the clock left pays about 9,200. */
export const RANKS = [
  { min: 10000, title: 'Keeper of the Press' },
  { min: 8500, title: 'Chief Sub-Editor' },
  { min: 7000, title: 'Senior Proofreader' },
  { min: 5500, title: 'Proofreader' },
  { min: 4000, title: 'Junior Sub' },
  { min: 0, title: 'Copy Boy' },
];

export function rankFor(score) {
  for (const rank of RANKS) if (score >= rank.min) return rank.title;
  return RANKS[RANKS.length - 1].title;
}
