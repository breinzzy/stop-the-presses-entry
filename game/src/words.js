// The game's own words, second edition: each entry is a correct word, the error
// as it comes off the line, the indices of the wrong letters, the hint, the band,
// and the error TYPE the round is about:
//   typo  — one letter is wrong (click it)
//   swap  — two letters changed places (click either of the pair)
//   extra — one letter too many (click the extra one)
//   double — two letters are wrong (click both, one at a time)
// Band 0: short words, Morning rounds 1-5. Band 1: longer words, Afternoon 6-10.
// Band 2: the tricky spellings, Night 11-14. Round 15 is always the headline.

export const WORDS = [
  // Band 0 — Morning
  { w: 'MORNING', t: 'MORNIGN', i: [5, 6], hint: 'the first light of day', band: 0, type: 'swap' },
  { w: 'LETTER', t: 'LETTTER', i: [3], hint: 'what the postman brings', band: 0, type: 'extra' },
  { w: 'GARDEN', t: 'GARDEM', i: [5], hint: 'where flowers grow', band: 0, type: 'typo' },
  { w: 'BRIDGE', t: 'BRIDJE', i: [4], hint: 'it spans the river', band: 0, type: 'typo' },
  { w: 'CANDLE', t: 'CANDIE', i: [4], hint: 'wax and a wick', band: 0, type: 'typo' },
  { w: 'MARKET', t: 'MARKEP', i: [5], hint: 'stalls and shoppers', band: 0, type: 'typo' },
  { w: 'SILVER', t: 'SILFER', i: [3], hint: 'second place, in metal', band: 0, type: 'typo' },
  { w: 'POCKET', t: 'POCKEP', i: [5], hint: 'where you keep loose change', band: 0, type: 'typo' },
  { w: 'POCKET', t: 'POCXQT', i: [3, 4], hint: 'where you keep loose change', band: 0, type: 'double' },
  { w: 'WINDOW', t: 'WINDOV', i: [5], hint: 'glass you look through', band: 0, type: 'typo' },
  { w: 'ANCHOR', t: 'ANCHAR', i: [4], hint: 'it holds the ship', band: 0, type: 'typo' },
  { w: 'BUTTER', t: 'BUTETR', i: [3, 4], hint: 'spread it on toast', band: 0, type: 'swap' },
  { w: 'CAMERA', t: 'CAMENQ', i: [4, 5], hint: 'it takes the picture', band: 0, type: 'double' },
  { w: 'BRIDGE', t: 'BRIGDE', i: [3, 4], hint: 'it spans the river', band: 0, type: 'swap' },
  { w: 'CANDLE', t: 'CANDLLE', i: [4], hint: 'wax and a wick', band: 0, type: 'extra' },
  // Band 1 — Afternoon
  { w: 'JOURNEY', t: 'JOURNAY', i: [5], hint: 'a long trip', band: 1, type: 'typo' },
  { w: 'MYSTERY', t: 'MYSTERJ', i: [6], hint: 'a puzzle with no answer yet', band: 1, type: 'typo' },
  { w: 'LANTERN', t: 'LANTERM', i: [6], hint: 'it lights the dark', band: 1, type: 'typo' },
  { w: 'HARVEST', t: 'HARVAST', i: [4], hint: 'the autumn gathering', band: 1, type: 'typo' },
  { w: 'COMPASS', t: 'COMPESS', i: [4], hint: 'it always points north', band: 1, type: 'typo' },
  { w: 'LIBRARY', t: 'LIBRABY', i: [5], hint: 'shelves of borrowed books', band: 1, type: 'typo' },
  { w: 'BALLOON', t: 'BALLOOON', i: [4, 5, 6], hint: 'it floats up, up, up', band: 1, type: 'extra' },
  { w: 'TORNADO', t: 'TORMADO', i: [3], hint: 'a twisting wind', band: 1, type: 'typo' },
  { w: 'VILLAGE', t: 'VILLEGE', i: [4], hint: 'smaller than a town', band: 1, type: 'typo' },
  { w: 'VILLAGE', t: 'VILLXGQ', i: [4, 6], hint: 'smaller than a town', band: 1, type: 'double' },
  { w: 'PICTURE', t: 'PICDURE', i: [3], hint: 'worth a thousand words', band: 1, type: 'typo' },
  { w: 'OCTOBER', t: 'OCTOPER', i: [4], hint: 'the tenth month', band: 1, type: 'typo' },
  { w: 'DIAMOND', t: 'DIANOND', i: [3], hint: 'the hardest stone there is', band: 1, type: 'typo' },
  { w: 'WHISPER', t: 'WHISPRE', i: [5, 6], hint: 'say it very quietly', band: 1, type: 'swap' },
  { w: 'JOURNEY', t: 'JOURNAX', i: [5, 6], hint: 'a long trip', band: 1, type: 'double' },
  { w: 'LANTERN', t: 'LANTERNN', i: [7], hint: 'it lights the dark', band: 1, type: 'extra' },
  // Band 2 — Night
  { w: 'RECEIVE', t: 'RECIEVE', i: [3, 4], hint: 'to take what is given', band: 2, type: 'swap' },
  { w: 'SEPARATE', t: 'SEPERATE', i: [3], hint: 'to set apart', band: 2, type: 'typo' },
  { w: 'DEFINITELY', t: 'DEFINATELY', i: [5], hint: 'for certain', band: 2, type: 'typo' },
  { w: 'ACCOMMODATE', t: 'ACCONMODATE', i: [4], hint: 'to make room for', band: 2, type: 'typo' },
  { w: 'TOMORROW', t: 'TOMROROW', i: [3, 4], hint: 'the day after today', band: 2, type: 'swap' },
  { w: 'YESTERDAY', t: 'YESTREDAY', i: [4, 5], hint: 'the day before today', band: 2, type: 'swap' },
  { w: 'BEAUTIFUL', t: 'BEAOTIFUL', i: [3], hint: 'lovely to look at', band: 2, type: 'typo' },
  { w: 'KNOWLEDGE', t: 'KNOVLEDGE', i: [3], hint: 'what you learn', band: 2, type: 'typo' },
  { w: 'THROUGH', t: 'THROUGHT', i: [7], hint: 'from one side to the other', band: 2, type: 'extra' },
  { w: 'BICYCLE', t: 'BICICLE', i: [3], hint: 'two wheels, no engine', band: 2, type: 'typo' },
  { w: 'CHOCOLATE', t: 'CHOCALATE', i: [4], hint: 'sweet and brown', band: 2, type: 'typo' },
  { w: 'CHOCOLATE', t: 'CHOCXLATQ', i: [4, 8], hint: 'sweet and brown', band: 2, type: 'double' },
  { w: 'ELEPHANT', t: 'ELEPKANT', i: [4], hint: 'the biggest land animal', band: 2, type: 'typo' },
  { w: 'SANDWICH', t: 'SANTWICH', i: [3], hint: 'lunch between bread', band: 2, type: 'typo' },
  { w: 'UMBRELLA', t: 'UMBRELAL', i: [6, 7], hint: 'it keeps the rain off', band: 2, type: 'swap' },
  { w: 'BUTTERFLY', t: 'BUTTEFRLY', i: [5, 6], hint: 'a caterpillar, grown up', band: 2, type: 'swap' },
  { w: 'KEYBOARD', t: 'KEYBAARD', i: [4], hint: 'where the letters live', band: 2, type: 'typo' },
  { w: 'SUNLIGHT', t: 'SUNLIGTH', i: [6, 7], hint: 'what the morning brings', band: 2, type: 'swap' },
  { w: 'MOUNTAIN', t: 'MOUNTEIN', i: [5], hint: 'taller than a hill', band: 2, type: 'typo' },
  { w: 'MOUNTAIN', t: 'MOUNTXIQ', i: [5, 7], hint: 'taller than a hill', band: 2, type: 'double' },
  { w: 'FESTIVAL', t: 'FESTIFAL', i: [5], hint: 'music, food and flags', band: 2, type: 'typo' },
  { w: 'TREASURE', t: 'TREASERE', i: [5], hint: 'buried gold', band: 2, type: 'typo' },
  { w: 'ADVENTURE', t: 'ADVENDURE', i: [5], hint: 'a daring journey', band: 2, type: 'typo' },
  { w: 'MOONLIGHT', t: 'MOOMLIGHT', i: [3], hint: 'silver light at night', band: 2, type: 'typo' },
  { w: 'RECEIVE', t: 'RECAIVQ', i: [3, 6], hint: 'to take what is given', band: 2, type: 'double' },
  { w: 'SEPARATE', t: 'SEPARATTE', i: [7], hint: 'to set apart', band: 2, type: 'extra' },
  { w: 'DEFINITELY', t: 'DEFINATELX', i: [5, 9], hint: 'for certain', band: 2, type: 'double' },
];

/** The last word of every shift: the front page headline. */
export const HEADLINE = {
  w: 'BREAKING NEWS',
  t: 'BREAKING MEWS',
  i: [9],
  hint: 'the front page shouts it',
  band: 3,
  type: 'typo',
};

/** The words the player is told to look for, by error type. */
export const TYPE_LABEL = {
  typo: 'ONE LETTER IS WRONG',
  swap: 'TWO LETTERS SWAPPED PLACES',
  extra: 'ONE LETTER TOO MANY',
  double: 'TWO LETTERS ARE WRONG',
};

/** Every word of a band, shuffled by the seeded random. */
export function shuffledBand(random, band) {
  const pool = WORDS.filter((entry) => entry.band === band);
  for (let index = pool.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [pool[index], pool[other]] = [pool[other], pool[index]];
  }
  return pool;
}
