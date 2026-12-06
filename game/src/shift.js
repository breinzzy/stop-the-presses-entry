// The shift, second edition: fifteen words off the line across three editions —
// Morning, Afternoon, Night — plus the headline, three clean traps, three
// misprints and the edition is recalled. Four error types (typo, swap, extra,
// double), three desk tools (magnifier, coffee, red pen) and a combo meter.
// Pure state, no DOM: the renderer paints what is here, and shots.js drives
// it straight for the screenshots.
import {
  CLEAN_ROUNDS,
  COFFEE_SECONDS,
  EDITIONS,
  FEEDBACK_SECONDS,
  HEADLINE_SECONDS,
  LIVES,
  REDPEN_FRACTION,
  ROUNDS,
  ROUND_SECONDS,
  SCORE,
  STREAK,
  TOOLS,
  editionFor,
  rankFor,
} from './config.js';
import { HEADLINE, TYPE_LABEL, shuffledBand } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

export const PHASE_ASK = 'ask';
export const PHASE_FIXED = 'fixed';
export const PHASE_MISSED = 'missed';

/** The band each round draws its word from; round 15 is the headline. */
function bandFor(round) {
  return round < 5 ? 0 : round < 10 ? 1 : 2;
}

export function createShift(random) {
  const shift = {
    screen: SCREEN_TITLE,
    roundIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    combo: 0,
    bestCombo: 0,
    lives: LIVES,
    rounds: [],
    tools: { ...TOOLS },
    toolsUsed: { magnifier: 0, coffee: 0, redpen: 0 },
    stats: { moves: 0, correct: 0, fixed: 0, cleanSpotted: 0, timeouts: 0, doubles: 0 },
    fixedByEdition: [0, 0, 0],
    feedback: '',
    feedbackTimer: 0,
    lastPoints: 0,
    lastMultiplier: 1,
    cursor: 0,
    cursorVisible: false,
    lastClicked: -1,
    won: false,
  };

  /** Deal the fifteen rounds: three clean traps among the first fourteen,
      headline last, one word of each band's pool per round. */
  function plan() {
    const bands = [shuffledBand(random, 0), shuffledBand(random, 1), shuffledBand(random, 2)];
    const taken = [0, 0, 0];
    const cleanAt = new Set();
    while (cleanAt.size < CLEAN_ROUNDS) cleanAt.add(Math.floor(random() * (ROUNDS - 1)));
    shift.rounds = [];
    for (let round = 0; round < ROUNDS; round += 1) {
      const entry = round === ROUNDS - 1 ? HEADLINE : bands[bandFor(round)][taken[bandFor(round)]];
      if (round !== ROUNDS - 1) taken[bandFor(round)] += 1;
      shift.rounds.push({
        entry,
        clean: cleanAt.has(round),
        timeMax: round === ROUNDS - 1 ? HEADLINE_SECONDS : ROUND_SECONDS[round],
        timeLeft: round === ROUNDS - 1 ? HEADLINE_SECONDS : ROUND_SECONDS[round],
        phase: PHASE_ASK,
        found: [],
        hintShown: false,
      });
    }
    // Set pieces, so every shift really has all four error kinds: the
    // Afternoon always throws a double error, the Night always hides an
    // extra letter — unless the slot is a clean trap, then the next slot up.
    const used = new Set(shift.rounds.map((round) => `${round.entry.w}|${round.entry.t}`));
    const ensureType = (type, slots) => {
      for (const slot of slots) {
        const round = shift.rounds[slot];
        if (round.clean) continue;
        if (round.entry.type === type) return;
        const pick = bands[bandFor(slot)].find(
          (entry) => entry.type === type && !used.has(`${entry.w}|${entry.t}`),
        );
        if (!pick) continue;
        round.entry = pick;
        used.add(`${pick.w}|${pick.t}`);
        return;
      }
    };
    ensureType('double', [7, 8, 9, 6, 10, 5, 11]);
    ensureType('extra', [11, 12, 13, 10, 9]);
  }

  function current() {
    return shift.rounds[shift.roundIndex];
  }

  function multiplierFor(streak) {
    return streak >= STREAK.tripleAt ? 3 : streak >= STREAK.doubleAt ? 2 : 1;
  }

  /** A correct move: score it, count the streak and the combo, show the feedback. */
  function scoreFix(kind, fraction = 1) {
    const round = current();
    shift.streak += 1;
    shift.combo += 1;
    shift.bestStreak = Math.max(shift.bestStreak, shift.streak);
    shift.bestCombo = Math.max(shift.bestCombo, shift.combo);
    const mult = multiplierFor(shift.streak);
    const speed = Math.round(SCORE.timeBonus * Math.max(0, round.timeLeft / round.timeMax));
    const base = round.entry.type === 'double' ? SCORE.doubleBase : SCORE.base;
    const comboBonus = SCORE.comboStep * Math.min(shift.combo, 10);
    const points = Math.round((base + speed + comboBonus) * mult * fraction);
    shift.score += points;
    shift.lastPoints = points;
    shift.lastMultiplier = mult;
    shift.stats.correct += 1;
    if (kind === 'clean') shift.stats.cleanSpotted += 1;
    else {
      shift.stats.fixed += 1;
      shift.fixedByEdition[bandFor(shift.roundIndex)] += 1;
      if (kind === 'double') shift.stats.doubles += 1;
    }
    round.phase = PHASE_FIXED;
    shift.feedback = kind === 'clean'
      ? `CLEAN — WELL SPOTTED! +${points}`
      : kind === 'double'
        ? `BOTH ERRORS FOUND! +${points}`
        : fraction < 1
          ? `RED PEN FIXED IT — HALF POINTS +${points}`
          : `FIXED! +${points}`;
    if (mult > 1) shift.feedback += `  ·  STREAK x${mult}`;
    if (shift.combo >= 3) shift.feedback += `  ·  COMBO x${shift.combo}`;
    shift.feedbackTimer = FEEDBACK_SECONDS;
  }

  /** A wrong move: a misprint slips into the edition. */
  function misprint(reason, timeout) {
    const round = current();
    shift.lives -= 1;
    shift.streak = 0;
    shift.combo = 0;
    if (timeout) shift.stats.timeouts += 1;
    round.phase = PHASE_MISSED;
    shift.feedback = reason;
    shift.feedbackTimer = FEEDBACK_SECONDS;
  }

  function finish() {
    shift.screen = SCREEN_OVER;
    shift.won = shift.lives > 0;
  }

  function advance() {
    if (shift.lives <= 0 || shift.roundIndex + 1 >= ROUNDS) {
      finish();
      return;
    }
    shift.roundIndex += 1;
    shift.cursor = 0;
    shift.cursorVisible = false;
  }

  return {
    state: shift,

    /** A fresh shift from the same seed: title screen, nothing scored yet. */
    reset() {
      plan();
      shift.screen = SCREEN_TITLE;
      shift.roundIndex = 0;
      shift.score = 0;
      shift.streak = 0;
      shift.bestStreak = 0;
      shift.combo = 0;
      shift.bestCombo = 0;
      shift.lives = LIVES;
      shift.tools = { ...TOOLS };
      shift.toolsUsed = { magnifier: 0, coffee: 0, redpen: 0 };
      shift.stats = { moves: 0, correct: 0, fixed: 0, cleanSpotted: 0, timeouts: 0, doubles: 0 };
      shift.fixedByEdition = [0, 0, 0];
      shift.feedback = '';
      shift.feedbackTimer = 0;
      shift.lastPoints = 0;
      shift.lastMultiplier = 1;
      shift.cursor = 0;
      shift.cursorVisible = false;
      shift.lastClicked = -1;
      shift.won = false;
    },

    start() {
      shift.screen = SCREEN_PLAY;
      shift.roundIndex = 0;
    },

    current,
    isAsking() {
      return shift.screen === SCREEN_PLAY && current().phase === PHASE_ASK;
    },

    /** The word as it stands on the line: the error, the clean word on a trap
        round, or the fixed word after a move. */
    displayWord() {
      const round = current();
      if (round.clean) return round.entry.w;
      return round.phase === PHASE_ASK ? round.entry.t : round.entry.w;
    },

    /** Indices to ring in green (found so far, or the fix) or red (the missed error). */
    markedIndices() {
      const round = current();
      if (round.phase === PHASE_ASK) return { green: [...round.found], red: [] };
      if (round.clean) {
        return round.phase === PHASE_FIXED
          ? { green: [], red: [] }
          : { green: [], red: [shift.lastClicked] };
      }
      return round.phase === PHASE_FIXED
        ? { green: round.entry.i, red: [] }
        : { green: [...round.found], red: round.entry.i };
    },

    /** Where the magnifier says the error hides, once it has been used. */
    magnifierHint() {
      const round = current();
      if (!round.hintShown) return '';
      const word = round.entry.t;
      const at = round.entry.i[0];
      if (round.entry.type === 'double') return 'The errors hide in both halves of the word.';
      if (at < word.length / 2) return 'The error hides in the first half of the word.';
      return 'The error hides in the second half of the word.';
    },

    /** The error type this round is about, for the tag over the word. */
    roundLabel() {
      const round = current();
      if (round.clean) return 'CLEAN OR NOT?';
      return TYPE_LABEL[round.entry.type];
    },

    clickTile(index) {
      if (!this.isAsking()) return;
      const round = current();
      shift.stats.moves += 1;
      shift.lastClicked = index;
      if (round.clean) {
        misprint('MISPRINT! That word was clean — nothing to fix.');
        return;
      }
      if (!round.entry.i.includes(index)) {
        misprint(`MISPRINT! The word was ${round.entry.w}.`);
        return;
      }
      if (round.entry.type === 'double') {
        if (round.found.includes(index)) return; // already circled: no penalty
        round.found.push(index);
        if (round.found.length < round.entry.i.length) {
          shift.stats.correct += 1; // each found letter is a correct move
          shift.feedback = 'ONE ERROR DOWN — ONE MORE HIDES IN THIS WORD.';
          shift.feedbackTimer = FEEDBACK_SECONDS;
          return;
        }
        scoreFix('double');
        return;
      }
      scoreFix(round.entry.type);
    },

    stampClean() {
      if (!this.isAsking()) return;
      const round = current();
      shift.stats.moves += 1;
      if (round.clean) scoreFix('clean');
      else misprint(`MISPRINT! There WAS an error in ${round.entry.t}.`);
    },

    /** Magnifier: reveal where the error hides. One use per shift is spent. */
    useMagnifier() {
      if (!this.isAsking()) return false;
      const round = current();
      if (shift.tools.magnifier <= 0 || round.hintShown) return false;
      shift.tools.magnifier -= 1;
      shift.toolsUsed.magnifier += 1;
      round.hintShown = true;
      return true;
    },

    /** Coffee: eight more seconds on the press clock. */
    useCoffee() {
      if (!this.isAsking()) return false;
      const round = current();
      if (shift.tools.coffee <= 0) return false;
      shift.tools.coffee -= 1;
      shift.toolsUsed.coffee += 1;
      round.timeLeft = Math.min(round.timeLeft + COFFEE_SECONDS, round.timeMax);
      return true;
    },

    /** Red pen: fix the word now, for half the points. On a clean word it is a misprint. */
    useRedpen() {
      if (!this.isAsking()) return false;
      const round = current();
      if (shift.tools.redpen <= 0) return false;
      shift.tools.redpen -= 1;
      shift.toolsUsed.redpen += 1;
      if (round.clean) {
        misprint('MISPRINT! That word was clean — the red pen made it worse.');
        return true;
      }
      round.found = [...round.entry.i];
      scoreFix(round.entry.type, REDPEN_FRACTION);
      return true;
    },

    /** Hurry past the feedback: a click or Space between words. */
    skipFeedback() {
      if (shift.screen === SCREEN_PLAY && current().phase !== PHASE_ASK) advance();
    },

    update(dt) {
      if (shift.screen !== SCREEN_PLAY) return;
      const round = current();
      if (round.phase === PHASE_ASK) {
        round.timeLeft -= dt;
        if (round.timeLeft <= 0) {
          round.timeLeft = 0;
          shift.stats.moves += 1;
          const shown = round.clean ? round.entry.w : round.entry.t;
          misprint(`TOO SLOW! The presses rolled with ${shown} in it.`, true);
        }
      } else {
        shift.feedbackTimer -= dt;
        if (shift.feedbackTimer <= 0) advance();
      }
    },

    /** For the staged screenshots: freeze the press clock where it is. */
    setTimeLeft(seconds) {
      current().timeLeft = seconds;
    },

    /** For the staged screenshots: play the correct move on this round. */
    playCorrect() {
      const round = current();
      if (round.clean) this.stampClean();
      else if (round.entry.type === 'double') {
        for (const index of round.entry.i) this.clickTile(index);
      } else this.clickTile(round.entry.i[0]);
    },

    /** The shift report for the end screen. */
    report() {
      const total = shift.stats.moves;
      return {
        score: shift.score,
        rank: rankFor(shift.score),
        won: shift.won,
        fixed: shift.stats.fixed,
        errorRounds: ROUNDS - CLEAN_ROUNDS,
        cleanSpotted: shift.stats.cleanSpotted,
        doubles: shift.stats.doubles,
        bestStreak: shift.bestStreak,
        bestCombo: shift.bestCombo,
        toolsUsed: shift.toolsUsed.magnifier + shift.toolsUsed.coffee + shift.toolsUsed.redpen,
        fixedByEdition: [...shift.fixedByEdition],
        livesLeft: shift.lives,
        accuracy: total === 0 ? 0 : Math.round((100 * shift.stats.correct) / total),
      };
    },
  };
}
