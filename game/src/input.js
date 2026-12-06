// Keyboard and pointer input. One-shot presses (start, pause, stamp, cursor moves,
// tools) are queued as bit flags and taken once by the loop, so a press between
// two frames is never lost and never counted twice. Tile clicks, the CLEAN stamp
// and the tool buttons arrive through their own one-shot slots, read the same way.

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_CLEAN = 4;
export const ACTION_LEFT = 8;
export const ACTION_RIGHT = 16;
export const ACTION_MAGNIFIER = 32;
export const ACTION_COFFEE = 64;
export const ACTION_REDPEN = 128;

const CONFIRM = new Set(['Space', 'Enter']);
const PAUSE = new Set(['KeyP', 'Escape']);
const CLEAN = new Set(['KeyC']);
const LEFT = new Set(['ArrowLeft']);
const RIGHT = new Set(['ArrowRight']);
const MAGNIFIER = new Set(['Digit1']);
const COFFEE = new Set(['Digit2']);
const REDPEN = new Set(['Digit3']);

export function createInput(stage) {
  let actions = 0;
  let tile = -1;
  let stamp = false;
  let tool = '';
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
    } else if (MAGNIFIER.has(event.code)) {
      if (!event.repeat) actions |= ACTION_MAGNIFIER;
    } else if (COFFEE.has(event.code)) {
      if (!event.repeat) actions |= ACTION_COFFEE;
    } else if (REDPEN.has(event.code)) {
      if (!event.repeat) actions |= ACTION_REDPEN;
    } else return;
    event.preventDefault();
  });

  // The renderer marks every letter tile data-tile="index", the stamp
  // data-stamp and each tool button data-tool="name": one listener on the
  // stage catches them all, and any click on the stage counts as a click
  // (to start, or to hurry past feedback).
  stage.addEventListener('click', (event) => {
    clicked = true;
    const tileButton = event.target.closest('[data-tile]');
    if (tileButton) {
      tile = Number.parseInt(tileButton.getAttribute('data-tile'), 10);
      return;
    }
    if (event.target.closest('[data-stamp]')) stamp = true;
    const toolButton = event.target.closest('[data-tool]');
    if (toolButton) tool = toolButton.getAttribute('data-tool');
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
    /** The tool button clicked since the last call, or ''. */
    takeTool() {
      const taken = tool;
      tool = '';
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
