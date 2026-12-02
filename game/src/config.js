// Every tuning number and colour in one place. The stage is a fixed 1280 by 480
// newspaper page; the renderer scales it to the window, so no rule below depends
// on the screen size.

export const STAGE = { width: 1280, height: 480 };

/** Words in one shift, and the last one is always the headline. */
export const ROUNDS = 10;
/** Misprints that slip through before the edition is recalled. */
export const LIVES = 3;
/** How many of the ten rounds show a clean word (no typo): the trap rounds. */
export const CLEAN_ROUNDS = 3;

/** Seconds on the press clock for each round (round 10 is the headline). */
export const ROUND_SECONDS = [20, 20, 20, 16, 16, 16, 12, 12, 12, 15];

/** Points for a fix: 100 flat plus up to 100 for speed. */
export const SCORE = { base: 100, timeBonus: 100 };
/** Streak multiplier: the 3rd fix in a row pays double, the 5th triple. */
export const STREAK = { doubleAt: 3, tripleAt: 5 };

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

/** The rank a shift earns, by score. */
export const RANKS = [
  { min: 1400, title: 'Keeper of the Press' },
  { min: 1100, title: 'Chief Sub-Editor' },
  { min: 800, title: 'Senior Proofreader' },
  { min: 500, title: 'Proofreader' },
  { min: 250, title: 'Junior Sub' },
  { min: 0, title: 'Copy Boy' },
];

export function rankFor(score) {
  for (const rank of RANKS) if (score >= rank.min) return rank.title;
  return RANKS[RANKS.length - 1].title;
}
