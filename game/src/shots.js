// The screenshot scenes behind ?shot=play|title|trap|end. Each one plays the real
// rules forward from a fresh shift, steered by the correct move, so the frame is
// what a short game really looks like and the same seed always gives the same frame.
import { ROUNDS } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './shift.js';

/** Play the shift forward `rounds` rounds, always making the correct move. */
function playRounds(shift, rounds) {
  for (let round = 0; round < rounds; round += 1) {
    shift.playCorrect();
    shift.skipFeedback();
  }
}

/**
 * Set `shift` to the named scene and return the screen to draw over it.
 * play: five rounds in, a double-error round just fixed with a tool spent and
 * the clock half run down — the cover shows the twist, the tools and the combo.
 * title: the title screen, nothing played. trap: a clean round just stamped.
 * end: the whole shift played clean, the report on screen.
 */
export function stageShot(name, shift) {
  shift.reset();
  if (name === 'title') {
    return { screen: SCREEN_TITLE };
  }
  shift.start();
  if (name === 'play') {
    // At least five rounds in, and on a double-error round, so the cover shows
    // the twist: two wrong letters just fixed, both ringed in green.
    let played = 0;
    while (played < 13) {
      const round = shift.current();
      if (played >= 5 && !round.clean && round.entry.type === 'double') break;
      shift.playCorrect();
      shift.skipFeedback();
      played += 1;
    }
    shift.useCoffee();
    shift.useMagnifier();
    shift.playCorrect();
    shift.setTimeLeft(shift.current().timeMax * 0.55);
    return { screen: SCREEN_PLAY };
  }
  if (name === 'trap') {
    // Play until a clean round comes up, then stamp it. The three clean rounds
    // always sit among the first fourteen, so this stops well before the headline.
    let guard = 0;
    while (!shift.current().clean && guard < 14) {
      shift.playCorrect();
      shift.skipFeedback();
      guard += 1;
    }
    shift.playCorrect();
    shift.setTimeLeft(shift.current().timeMax * 0.7);
    return { screen: SCREEN_PLAY };
  }
  // end: a perfect shift, every word fixed, every clean word stamped.
  playRounds(shift, ROUNDS);
  return { screen: SCREEN_OVER };
}
