// The game's own words: each entry is a correct word, the typo as it comes off
// the line, the indices of the wrong letter (either of a swapped pair counts,
// any letter of a doubled run counts), and the hint the player reads.
// Band 0: short words, rounds 1-3. Band 1: longer words, rounds 4-6.
// Band 2: the tricky spellings, rounds 7-9. Round 10 is always the headline.

export const WORDS = [
  // Band 0
  { w: 'MORNING', t: 'MORNIGN', i: [5, 6], hint: 'the first light of day', band: 0 },
  { w: 'LETTER', t: 'LETTTER', i: [2, 3, 4], hint: 'what the postman brings', band: 0 },
  { w: 'GARDEN', t: 'GARDEM', i: [5], hint: 'where flowers grow', band: 0 },
  { w: 'BRIDGE', t: 'BRIDJE', i: [4], hint: 'it spans the river', band: 0 },
  { w: 'CANDLE', t: 'CANDIE', i: [4], hint: 'wax and a wick', band: 0 },
  { w: 'MARKET', t: 'MARKEP', i: [5], hint: 'stalls and shoppers', band: 0 },
  { w: 'SILVER', t: 'SILFER', i: [3], hint: 'second place, in metal', band: 0 },
  { w: 'POCKET', t: 'POCKEP', i: [5], hint: 'where you keep loose change', band: 0 },
  { w: 'WINDOW', t: 'WINDOV', i: [5], hint: 'glass you look through', band: 0 },
  { w: 'ANCHOR', t: 'ANCHAR', i: [4], hint: 'it holds the ship', band: 0 },
  { w: 'BUTTER', t: 'BUTTEQ', i: [5], hint: 'spread it on toast', band: 0 },
  { w: 'CAMERA', t: 'CAMENA', i: [4], hint: 'it takes the picture', band: 0 },
  // Band 1
  { w: 'JOURNEY', t: 'JOURNAY', i: [5], hint: 'a long trip', band: 1 },
  { w: 'MYSTERY', t: 'MYSTERJ', i: [6], hint: 'a puzzle with no answer yet', band: 1 },
  { w: 'LANTERN', t: 'LANTERM', i: [6], hint: 'it lights the dark', band: 1 },
  { w: 'HARVEST', t: 'HARVAST', i: [4], hint: 'the autumn gathering', band: 1 },
  { w: 'COMPASS', t: 'COMPESS', i: [4], hint: 'it always points north', band: 1 },
  { w: 'LIBRARY', t: 'LIBRABY', i: [5], hint: 'shelves of borrowed books', band: 1 },
  { w: 'BALLOON', t: 'BALLOOON', i: [4, 5, 6], hint: 'it floats up, up, up', band: 1 },
  { w: 'TORNADO', t: 'TORMADO', i: [3], hint: 'a twisting wind', band: 1 },
  { w: 'VILLAGE', t: 'VILLEGE', i: [4], hint: 'smaller than a town', band: 1 },
  { w: 'PICTURE', t: 'PICDURE', i: [3], hint: 'worth a thousand words', band: 1 },
  { w: 'OCTOBER', t: 'OCTOPER', i: [4], hint: 'the tenth month', band: 1 },
  { w: 'DIAMOND', t: 'DIANOND', i: [3], hint: 'the hardest stone there is', band: 1 },
  { w: 'WHISPER', t: 'WHISBER', i: [4], hint: 'say it very quietly', band: 1 },
  // Band 2
  { w: 'RECEIVE', t: 'RECIEVE', i: [3, 4], hint: 'to take what is given', band: 2 },
  { w: 'SEPARATE', t: 'SEPERATE', i: [3], hint: 'to set apart', band: 2 },
  { w: 'DEFINITELY', t: 'DEFINATELY', i: [5], hint: 'for certain', band: 2 },
  { w: 'ACCOMMODATE', t: 'ACCONMODATE', i: [4], hint: 'to make room for', band: 2 },
  { w: 'TOMORROW', t: 'TOMMOROW', i: [3, 4], hint: 'the day after today', band: 2 },
  { w: 'YESTERDAY', t: 'YESTREDAY', i: [4, 5], hint: 'the day before today', band: 2 },
  { w: 'BEAUTIFUL', t: 'BEAOTIFUL', i: [3], hint: 'lovely to look at', band: 2 },
  { w: 'KNOWLEDGE', t: 'KNOVLEDGE', i: [3], hint: 'what you learn', band: 2 },
  { w: 'THROUGH', t: 'THROUGHT', i: [7], hint: 'from one side to the other', band: 2 },
  { w: 'BICYCLE', t: 'BICICLE', i: [3], hint: 'two wheels, no engine', band: 2 },
  { w: 'CHOCOLATE', t: 'CHOCALATE', i: [4], hint: 'sweet and brown', band: 2 },
  { w: 'ELEPHANT', t: 'ELEPKANT', i: [4], hint: 'the biggest land animal', band: 2 },
  { w: 'SANDWICH', t: 'SANTWICH', i: [3], hint: 'lunch between bread', band: 2 },
  { w: 'UMBRELLA', t: 'UMBRERLA', i: [5], hint: 'it keeps the rain off', band: 2 },
  { w: 'BUTTERFLY', t: 'BUTTEFRLY', i: [5, 6], hint: 'a caterpillar, grown up', band: 2 },
  { w: 'KEYBOARD', t: 'KEYBAARD', i: [4], hint: 'where the letters live', band: 2 },
  { w: 'SUNLIGHT', t: 'SUNLIGTH', i: [6, 7], hint: 'what the morning brings', band: 2 },
  { w: 'MOUNTAIN', t: 'MOUNTEIN', i: [5], hint: 'taller than a hill', band: 2 },
  { w: 'FESTIVAL', t: 'FESTIFAL', i: [5], hint: 'music, food and flags', band: 2 },
  { w: 'TREASURE', t: 'TREASERE', i: [5], hint: 'buried gold', band: 2 },
  { w: 'ADVENTURE', t: 'ADVENDURE', i: [5], hint: 'a daring journey', band: 2 },
  { w: 'MOONLIGHT', t: 'MOOMLIGHT', i: [3], hint: 'silver light at night', band: 2 },
];

/** The last word of every shift: the front page headline. */
export const HEADLINE = {
  w: 'BREAKING NEWS',
  t: 'BREAKING MEWS',
  i: [9],
  hint: 'the front page shouts it',
  band: 3,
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
