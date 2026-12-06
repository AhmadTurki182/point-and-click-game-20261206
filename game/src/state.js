// Warung Lentera: the single source of truth for one play-through.
// Every flag here is a fact the story remembers: what the player lit, bought,
// gave away and opened. Nothing about the scene is kept anywhere else.
export const ITEM_KOIN = 'koin';
export const ITEM_KOREK = 'korek';
export const ITEM_KOPI = 'kopi';
export const ITEM_KUNCI = 'kunci';

/** A fresh night at the warung: two things in the bag, everything else undone. */
export function createGameState() {
  return {
    lanternLit: false,
    radioOn: false,
    coffeeBought: false,
    coffeeGiven: false,
    hasKey: false,
    drawerOpen: false,
    letterRead: false,
    talked: 0,
    selected: null,
    items: [ITEM_KOIN, ITEM_KOREK],
    finished: false,
  };
}

/** Start over from a fresh night, keeping the same state object. */
export function resetGameState(state) {
  const fresh = createGameState();
  for (const key of Object.keys(fresh)) state[key] = fresh[key];
}

export function hasItem(state, item) {
  return state.items.includes(item);
}

/** Put an item in the bag; false when it is already there. */
export function addItem(state, item) {
  if (hasItem(state, item)) return false;
  state.items.push(item);
  return true;
}

/** Take an item out of the bag; false when it was not there. */
export function removeItem(state, item) {
  const at = state.items.indexOf(item);
  if (at === -1) return false;
  state.items.splice(at, 1);
  if (state.selected === item) state.selected = null;
  return true;
}

/** How far the night has gone, for the scene's glow and the ending. */
export function storyProgress(state) {
  let done = 0;
  if (state.lanternLit) done += 1;
  if (state.coffeeBought) done += 1;
  if (state.coffeeGiven) done += 1;
  if (state.drawerOpen) done += 1;
  if (state.letterRead) done += 1;
  return done;
}
