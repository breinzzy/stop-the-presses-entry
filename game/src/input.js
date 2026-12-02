// Keyboard and pointer input. One-shot presses (start, pause, stamp, cursor moves)
// are queued as bit flags and taken once by the loop, so a press between two
// frames is never lost and never counted twice. Tile clicks and the CLEAN stamp
// arrive through their own one-shot slots, read the same way.

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_CLEAN = 4;
export const ACTION_LEFT = 8;
export const ACTION_RIGHT = 16;

const CONFIRM = new Set(['Space', 'Enter']);
const PAUSE = new Set(['KeyP', 'Escape']);
const CLEAN = new Set(['KeyC']);
const LEFT = new Set(['ArrowLeft']);
const RIGHT = new Set(['ArrowRight']);

export function createInput(stage) {
  let actions = 0;
  let tile = -1;
  let stamp = false;
  let clicked = false;

  window.addEventListener('keydown', (event) => {
    if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
    } else if (PAUSE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_PAUSE;
    } else if (CLEAN.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CLEAN;
    } else if (LEFT.has(event.code)) {
      if (!event.repeat) actions |= ACTION_LEFT;
    } else if (RIGHT.has(event.code)) {
      if (!event.repeat) actions |= ACTION_RIGHT;
    } else return;
    event.preventDefault();
  });

  // The renderer marks every letter tile data-tile="index" and the stamp
  // data-stamp: one listener on the stage catches them all, and any click on
  // the stage counts as a click (to start, or to hurry past feedback).
  stage.addEventListener('click', (event) => {
    clicked = true;
    const tileButton = event.target.closest('[data-tile]');
    if (tileButton) {
      tile = Number.parseInt(tileButton.getAttribute('data-tile'), 10);
      return;
    }
    if (event.target.closest('[data-stamp]')) stamp = true;
  });

  return {
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The tile clicked since the last call, or -1. */
    takeTile() {
      const taken = tile;
      tile = -1;
      return taken;
    },
    /** Whether the CLEAN stamp was clicked since the last call. */
    takeStamp() {
      const taken = stamp;
      stamp = false;
      return taken;
    },
    /** Whether the stage was clicked at all since the last call. */
    takeClick() {
      const taken = clicked;
      clicked = false;
      return taken;
    },
  };
}
