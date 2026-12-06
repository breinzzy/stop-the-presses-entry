// Boot and the one loop: input is read every frame, the shift advances in real
// time, and the renderer paints what is there. The game moves between four
// screens: title, play, paused and game over. Fifteen words across three
// editions, four kinds of error, three desk tools — and the headline last.
//
// ?seed=N fixes the dealt words. ?shot=play|title|trap|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createShift, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './shift.js';
import {
  ACTION_CLEAN,
  ACTION_COFFEE,
  ACTION_CONFIRM,
  ACTION_LEFT,
  ACTION_MAGNIFIER,
  ACTION_PAUSE,
  ACTION_REDPEN,
  ACTION_RIGHT,
  createInput,
} from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

// A page error the screenshot driver can read back.
window.addEventListener('error', (event) => {
  window.__error = String(event.message || event.error || 'page error');
});

const stage = document.getElementById('stage');
const shift = createShift(createRandom(seed));
const renderer = createRenderer(stage);

// Test handle: the playtest driver reads the shift through this.
window.__shift = shift;
renderer.fit();
window.addEventListener('resize', () => renderer.fit());

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, shift);
  let painted = 0;
  function paint() {
    renderer.draw(shift, 0);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(stage);
  let best = readBest();
  let last = performance.now();

  function announce(message) {
    renderer.setStatus(message);
  }

  function startShift() {
    shift.reset();
    shift.start();
    announce(`Playing. ${shift.state.lives} plates. Word 1 of 15.`);
  }

  function endShift() {
    const report = shift.report();
    if (report.score > best) {
      best = report.score;
      saveBest(best);
    }
    announce(report.won
      ? `The edition is out. Score ${report.score}. Best ${best}.`
      : `The edition is recalled. Score ${report.score}. Best ${best}.`);
  }

  function useTool(name) {
    if (!shift.isAsking()) return;
    if (name === 'magnifier') shift.useMagnifier();
    else if (name === 'coffee') shift.useCoffee();
    else if (name === 'redpen') shift.useRedpen();
  }

  function handleActions() {
    const actions = input.takeActions();
    const state = shift.state;
    if (actions & ACTION_PAUSE) {
      if (state.screen === SCREEN_PLAY) {
        state.screen = SCREEN_PAUSED;
        announce('Paused.');
      } else if (state.screen === SCREEN_PAUSED) {
        state.screen = SCREEN_PLAY;
        announce('Playing.');
      }
      return;
    }
    if (state.screen === SCREEN_TITLE || state.screen === SCREEN_OVER) {
      if (actions & ACTION_CONFIRM) startShift();
      return;
    }
    if (state.screen !== SCREEN_PLAY) return;
    // The cursor walks the letters, never the gap in the headline.
    const moveCursor = (dir) => {
      const word = shift.displayWord();
      let next = state.cursor;
      do {
        next = (next + dir + word.length) % word.length;
      } while (word[next] === ' ');
      state.cursor = next;
    };
    if (actions & ACTION_LEFT) {
      state.cursorVisible = true;
      moveCursor(-1);
    }
    if (actions & ACTION_RIGHT) {
      state.cursorVisible = true;
      moveCursor(1);
    }
    if (actions & ACTION_CLEAN) shift.stampClean();
    if (actions & ACTION_MAGNIFIER) useTool('magnifier');
    if (actions & ACTION_COFFEE) useTool('coffee');
    if (actions & ACTION_REDPEN) useTool('redpen');
    if (actions & ACTION_CONFIRM) {
      if (shift.isAsking()) shift.clickTile(state.cursor);
      else shift.skipFeedback();
    }
  }

  function handlePointer() {
    const state = shift.state;
    // Take every one-shot slot up front: a tile click must not leak into the
    // "click anywhere" fallback on the next frame and skip the feedback.
    const tile = input.takeTile();
    const stamped = input.takeStamp();
    const tool = input.takeTool();
    const clicked = input.takeClick();
    if (tile >= 0) {
      if (state.screen === SCREEN_PLAY) {
        if (shift.isAsking()) shift.clickTile(tile);
        else shift.skipFeedback();
      }
      return;
    }
    if (stamped) {
      if (state.screen === SCREEN_PLAY) shift.stampClean();
      return;
    }
    if (tool) {
      if (state.screen === SCREEN_PLAY) useTool(tool);
      return;
    }
    if (!clicked) return;
    // A click anywhere else starts the shift, or hurries past feedback.
    if (state.screen === SCREEN_TITLE || state.screen === SCREEN_OVER) startShift();
    else if (state.screen === SCREEN_PLAY && !shift.isAsking()) shift.skipFeedback();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    handleActions();
    handlePointer();
    const before = shift.state.screen;
    if (before === SCREEN_PLAY) shift.update(dt);
    if (before === SCREEN_PLAY && shift.state.screen === SCREEN_OVER) endShift();
    renderer.draw(shift, best);
  }

  // Leaving the tab pauses a running game rather than letting the presses roll unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && shift.state.screen === SCREEN_PLAY) {
      shift.state.screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Stop the Presses. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
