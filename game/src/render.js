// The renderer: a newspaper page in the DOM, painted from the shift's state. The
// stage is a fixed 1280 by 480 page, scaled to the window; every screen (title,
// play, paused, over) is one section, and the play screen rebuilds its word tiles
// only when the round or the phase changes, so the press clock can tick cheaply.
import { ROUNDS, STAGE, STREAK } from './config.js';
import { SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './shift.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/** A mini error example: the word with its wrong letters in red, plus its label. */
function miniExample(word, wrong, label) {
  const box = el('div', 'mini-example');
  const letters = el('div', 'mini-word');
  [...word].forEach((letter, index) => {
    letters.append(el('span', wrong.includes(index) ? 'mini-wrong' : 'mini-letter', letter));
  });
  box.append(letters, el('div', 'mini-label', label));
  return box;
}

export function createRenderer(stage) {
  stage.innerHTML = '';

  const masthead = el('div', 'masthead');
  masthead.append(
    el('span', 'mast-left', 'THE DAILY WORD'),
    el('span', 'mast-centre', 'STOP THE PRESSES!'),
    el('span', 'mast-right', 'SECOND EDITION'),
  );

  // ---- title screen ----
  const title = el('section', 'screen screen-title');
  const titleHead = el('h1', 'game-title', 'STOP THE PRESSES!');
  const titleSub = el('p', 'game-sub',
    'The proofreader\u2019s shift at The Daily Word \u2014 fifteen words, three editions, one morning paper.');
  const how = el('div', 'how');
  const step1 = el('div', 'how-step');
  step1.append(el('div', 'how-num', '1'), el('h2', null, 'FOUR KINDS OF ERROR'));
  const minis = el('div', 'minis');
  minis.append(
    miniExample('MORNIGN', [5], 'TYPO'),
    miniExample('RECIEVE', [3, 4], 'SWAP'),
    miniExample('LETTTER', [3], 'EXTRA'),
    miniExample('CAMENQ', [4, 5], 'DOUBLE'),
  );
  step1.append(minis);
  step1.append(el('p', null, 'Click the wrong letters to fix them — a double error needs both.'));
  const step2 = el('div', 'how-step');
  step2.append(el('div', 'how-num', '2'), el('h2', null, 'TOOLS ON YOUR DESK'),
    el('div', 'how-example', '\uD83D\uDD0D \u2615 \u2712'),
    el('p', null, 'Magnifier finds the error, coffee buys 8 seconds, red pen fixes it for half points. Some words are clean — stamp CLEAN instead.'));
  const step3 = el('div', 'how-step');
  step3.append(el('div', 'how-num', '3'), el('h2', null, 'THREE MISPRINTS'),
    el('div', 'how-example', '\u25CF \u25CF \u25CF'),
    el('p', null, 'Three slip through and the edition is recalled. Faster fixes earn more \u2014 streaks pay double, then triple, and combos add up.'));
  how.append(step1, step2, step3);
  const titleFoot = el('p', 'title-foot');
  const titleBest = el('p', 'title-best');
  title.append(titleHead, titleSub, how, titleFoot, titleBest);

  // ---- play screen ----
  const play = el('section', 'screen screen-play');
  const hud = el('div', 'hud');
  const hudWord = el('span', 'hud-word');
  const hudScore = el('span', 'hud-score');
  const hudCombo = el('span', 'hud-combo');
  const hudStreak = el('span', 'hud-streak');
  const hudLives = el('span', 'hud-lives');
  const hudBest = el('span', 'hud-best');
  hud.append(hudWord, hudScore, hudCombo, hudStreak, hudLives, hudBest);
  const clock = el('div', 'clock');
  const clockText = el('span', 'clock-text');
  const clockBar = el('div', 'clock-bar');
  const clockFill = el('div', 'clock-fill');
  clockBar.append(clockFill);
  clock.append(clockText, clockBar);
  const tools = el('div', 'tools');
  const toolMagnifier = el('button', 'tool', '\uD83D\uDD0D MAGNIFIER ×2');
  toolMagnifier.setAttribute('data-tool', 'magnifier');
  toolMagnifier.setAttribute('type', 'button');
  const toolCoffee = el('button', 'tool', '\u2615 COFFEE ×2');
  toolCoffee.setAttribute('data-tool', 'coffee');
  toolCoffee.setAttribute('type', 'button');
  const toolRedpen = el('button', 'tool', '\u2712 RED PEN ×1');
  toolRedpen.setAttribute('data-tool', 'redpen');
  toolRedpen.setAttribute('type', 'button');
  tools.append(toolMagnifier, toolCoffee, toolRedpen);
  const tag = el('p', 'tag');
  const wordRow = el('div', 'word-row');
  const hint = el('p', 'hint');
  const feedback = el('p', 'feedback');
  const bottom = el('div', 'bottom');
  const controls = el('p', 'controls',
    'Click the wrong letter  \u00B7  \u2190 \u2192 move, Enter pick  \u00B7  C stamp CLEAN  \u00B7  1/2/3 tools  \u00B7  P pause');
  const stamp = el('button', 'stamp', 'CLEAN');
  stamp.setAttribute('data-stamp', '');
  stamp.setAttribute('type', 'button');
  bottom.append(controls, stamp);
  play.append(hud, clock, tools, tag, wordRow, hint, feedback, bottom);

  // ---- paused screen ----
  const paused = el('section', 'screen screen-paused');
  paused.append(
    el('h1', 'paused-title', 'PAUSED'),
    el('p', 'paused-sub', 'The presses wait for no one. Press P to resume.'),
  );

  // ---- end screen ----
  const over = el('section', 'screen screen-over');
  const overTitle = el('h1', 'over-title');
  const overScore = el('p', 'over-score');
  const overRank = el('p', 'over-rank');
  const overReport = el('div', 'over-report');
  const overFoot = el('p', 'over-foot', 'PRESS SPACE TO PLAY AGAIN');
  const overBest = el('p', 'over-best');
  over.append(overTitle, overScore, overRank, overReport, overFoot, overBest);

  const status = el('p', null);
  status.id = 'status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  stage.append(masthead, title, play, paused, over, status);

  let lastWordKey = '';
  let lastScreen = '';

  function buildTiles(shift) {
    const word = shift.displayWord();
    const marks = shift.markedIndices();
    wordRow.innerHTML = '';
    const size = Math.max(40, Math.min(72, Math.floor(860 / word.length)));
    wordRow.style.setProperty('--tile', `${size}px`);
    wordRow.style.setProperty('--tile-font', `${Math.round(size * 0.72)}px`);
    [...word].forEach((letter, index) => {
      if (letter === ' ') {
        wordRow.append(el('span', 'tile-gap'));
        return;
      }
      const tile = el('button', 'tile', letter);
      tile.setAttribute('data-tile', String(index));
      tile.setAttribute('type', 'button');
      tile.setAttribute('aria-label', `letter ${index + 1}: ${letter}`);
      if (marks.green.includes(index)) tile.classList.add('tile-fixed');
      if (marks.red.includes(index)) tile.classList.add('tile-wrong');
      if (shift.state.cursorVisible && shift.state.cursor === index) tile.classList.add('tile-cursor');
      wordRow.append(tile);
    });
  }

  function drawPlay(shift, best) {
    const state = shift.state;
    const round = shift.current();
    const edition = round.entry.band === 3 ? 'HEADLINE' : ['MORNING', 'AFTERNOON', 'NIGHT'][round.entry.band];
    hudWord.textContent = `${edition} · WORD ${state.roundIndex + 1} / ${ROUNDS}`;
    hudScore.textContent = `SCORE ${state.score}`;
    hudCombo.textContent = state.combo >= 2 ? `COMBO x${state.combo}` : 'COMBO —';
    hudCombo.classList.toggle('hot', state.combo >= 3);
    hudStreak.textContent = state.streak >= 2 ? `STREAK x${state.streak}` : 'STREAK —';
    hudStreak.classList.toggle('hot', state.streak >= STREAK.doubleAt);
    hudLives.textContent = `PLATES ${'\u25CF'.repeat(state.lives)}${'\u25CB'.repeat(3 - state.lives)}`;
    hudBest.textContent = `BEST ${Math.max(best, state.score)}`;
    const seconds = Math.ceil(round.timeLeft);
    clockText.textContent = `PRESSES ROLL IN ${seconds}s`;
    clockFill.style.width = `${Math.max(0, (100 * round.timeLeft) / round.timeMax)}%`;
    clockFill.classList.toggle('urgent', round.timeLeft <= 5);
    const asking = round.phase === 'ask';
    toolMagnifier.textContent = `\uD83D\uDD0D MAGNIFIER ×${state.tools.magnifier}`;
    toolCoffee.textContent = `\u2615 COFFEE ×${state.tools.coffee}`;
    toolRedpen.textContent = `\u2712 RED PEN ×${state.tools.redpen}`;
    toolMagnifier.disabled = !asking || state.tools.magnifier <= 0 || round.hintShown;
    toolCoffee.disabled = !asking || state.tools.coffee <= 0;
    toolRedpen.disabled = !asking || state.tools.redpen <= 0;
    tag.textContent = shift.roundLabel();
    const magnifier = shift.magnifierHint();
    if (magnifier) tag.textContent += `  ·  ${magnifier}`;
    const key = `${state.roundIndex}:${round.phase}:${shift.displayWord()}:${state.cursor}:${state.cursorVisible}:${round.found.join(',')}:${round.hintShown}`;
    if (key !== lastWordKey) {
      lastWordKey = key;
      buildTiles(shift);
    }
    hint.textContent = `HINT: ${round.entry.hint}`;
    if (round.phase === 'ask') {
      feedback.className = 'feedback feedback-ask';
      if (round.found.length > 0) {
        feedback.textContent = 'ONE ERROR DOWN — ONE MORE HIDES IN THIS WORD.';
      } else {
        feedback.textContent = round.clean
          ? 'Is this word clean? Stamp CLEAN — or circle a letter if you see an error.'
          : 'Find the error and click it — or stamp CLEAN if the word is right.';
      }
    } else {
      feedback.className = round.phase === 'fixed' ? 'feedback feedback-fixed' : 'feedback feedback-missed';
      feedback.textContent = state.feedback;
    }
    stamp.disabled = !asking;
  }

  function drawOver(shift, best) {
    const report = shift.report();
    overTitle.textContent = report.won ? 'THE EDITION IS OUT!' : 'THE EDITION IS RECALLED!';
    overTitle.className = report.won ? 'over-title over-win' : 'over-title over-lose';
    overScore.textContent = `${report.score} POINTS`;
    overRank.textContent = `RANK: ${report.rank}`;
    overReport.innerHTML = '';
    const editionNames = ['Morning', 'Afternoon', 'Night'];
    const rows = [
      ['Words fixed', `${report.fixed} / ${report.errorRounds}`],
      ['Clean words spotted', `${report.cleanSpotted} / 3`],
      ['Double errors found', `${report.doubles}`],
      ['Best streak', `x${report.bestStreak}`],
      ['Best combo', `x${report.bestCombo}`],
      ['Tools used', `${report.toolsUsed} / 5`],
      ...editionNames.map((name, index) => [`${name} edition fixed`, `${report.fixedByEdition[index]} / 5`]),
      ['Accuracy', `${report.accuracy}%`],
      ['Plates left', `${'\u25CF'.repeat(report.livesLeft)}${'\u25CB'.repeat(3 - report.livesLeft)}`],
    ];
    for (const [label, value] of rows) {
      const row = el('div', 'report-row');
      row.append(el('span', 'report-label', label), el('span', 'report-value', value));
      overReport.append(row);
    }
    overBest.textContent = `BEST ${Math.max(best, report.score)}`;
  }

  return {
    draw(shift, best) {
      const screen = shift.state.screen;
      title.classList.toggle('shown', screen === SCREEN_TITLE);
      play.classList.toggle('shown', screen === SCREEN_PLAY);
      paused.classList.toggle('shown', screen === SCREEN_PAUSED);
      over.classList.toggle('shown', screen === SCREEN_OVER);
      if (screen !== lastScreen) {
        lastScreen = screen;
        lastWordKey = '';
        if (screen === SCREEN_TITLE) {
          titleFoot.textContent = 'PRESS SPACE OR CLICK TO START';
          titleBest.textContent = best > 0 ? `BEST SHIFT: ${best} POINTS` : 'FIRST SHIFT — MAKE IT COUNT';
        }
      }
      if (screen === SCREEN_PLAY) drawPlay(shift, best);
      if (screen === SCREEN_OVER) drawOver(shift, best);
    },

    setStatus(text) {
      status.textContent = text;
    },

    /** Fit the fixed page into the window, keeping its 1280 by 480 shape. */
    fit() {
      const scale = Math.min(window.innerWidth / STAGE.width, window.innerHeight / STAGE.height);
      stage.style.transform = `translate(-50%, -50%) scale(${scale})`;
    },
  };
}
