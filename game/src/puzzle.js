// Warung Lentera: what every click does. Hotspots answer from the story, not
// from combining everything with everything: the coin buys coffee, the coffee
// earns the key, the key opens the drawer, the drawer holds the letter.
import { ITEM_KOPI, ITEM_KOIN, ITEM_KOREK, ITEM_KUNCI, addItem, hasItem, removeItem } from './state.js';
import { giveCoffeeLine, lineFor, talkLine } from './dialogue.js';

/**
 * The result of one click: the line to show, the sound to play, and whether
 * the scene changed enough to repaint with a fresh glow.
 */
function result(key, sound = 'click', changed = false) {
  const line = lineFor(key);
  return { speaker: line.speaker, text: line.text, sound, changed };
}

/** Click a hotspot with nothing (or the wrong thing) selected. */
export function clickHotspot(state, target) {
  if (target === 'lentera') return clickLantern(state);
  if (target === 'teko') return clickPot(state);
  if (target === 'radio') return clickRadio(state);
  if (target === 'darno') return talkToDarno(state);
  if (target === 'laci') return clickDrawer(state);
  return result('intro');
}

/** Use the selected inventory item on a hotspot. */
export function useItemOn(state, item, target) {
  if (item === ITEM_KOREK && target === 'lentera') return lightLantern(state);
  if (item === ITEM_KOIN && target === 'teko') return buyCoffee(state);
  if (item === ITEM_KOPI && target === 'darno') return giveCoffee(state);
  if (item === ITEM_KUNCI && target === 'laci') return openDrawer(state);
  return result('wrongItem', 'click', false);
}

function clickLantern(state) {
  if (state.lanternLit) return result('lanternAlready');
  return result('lanternDark', 'click', false);
}

function lightLantern(state) {
  if (state.lanternLit) return result('lanternAlready');
  state.lanternLit = true;
  return result('lanternLit', 'chime', true);
}

function clickPot(state) {
  if (state.coffeeBought) return result('coffeeAlready');
  if (!hasItem(state, ITEM_KOIN)) return result('coffeeNoCoin');
  return result('tekoPlain', 'click', false);
}

function buyCoffee(state) {
  if (state.coffeeBought) return result('coffeeAlready');
  removeItem(state, ITEM_KOIN);
  addItem(state, ITEM_KOPI);
  state.coffeeBought = true;
  return result('coffeeBought', 'pour', true);
}

function clickRadio(state) {
  state.radioOn = !state.radioOn;
  return result(state.radioOn ? 'radioOn' : 'radioOff', state.radioOn ? 'music' : 'silence', true);
}

function clickDrawer(state) {
  if (state.drawerOpen) {
    if (!state.letterRead) return readLetter(state);
    return result('drawerEmpty');
  }
  return result('drawerLocked', 'click', false);
}

function openDrawer(state) {
  if (state.drawerOpen) return result('drawerEmpty');
  state.drawerOpen = true;
  removeItem(state, ITEM_KUNCI);
  return result('drawerOpened', 'chime', true);
}

/** Talk to Pak Darno; handing him the coffee is the night's turning point. */
export function talkToDarno(state) {
  const line = talkLine(state);
  state.talked += 1;
  return { speaker: line.speaker, text: line.text, sound: 'click', changed: false };
}

function giveCoffee(state) {
  if (!hasItem(state, ITEM_KOPI)) return result('darnoPlain');
  const line = giveCoffeeLine(state);
  removeItem(state, ITEM_KOPI);
  addItem(state, ITEM_KUNCI);
  state.coffeeGiven = true;
  state.hasKey = true;
  return { speaker: line.speaker, text: line.text, sound: 'chime', changed: true };
}

/** Read the letter in the open drawer: the story ends. */
export function readLetter(state) {
  if (!state.drawerOpen || state.letterRead) return null;
  state.letterRead = true;
  state.finished = true;
  const line = lineFor('letterRead');
  return { speaker: line.speaker, text: line.text, sound: 'chime', changed: true };
}
