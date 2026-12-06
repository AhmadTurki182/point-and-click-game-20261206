// Warung Lentera: the screenshot scenes behind ?shot=awal|lentera|kopi|tamat.
// Each one plays the real rules forward from a fresh night, calling the same
// puzzle functions a player would, so the frame is what a real play-through
// looks like at that moment — never a mock-up.
import { createGameState } from './state.js';
import { clickHotspot, readLetter, useItemOn } from './puzzle.js';
import { ITEM_KOIN, ITEM_KOREK, ITEM_KOPI, ITEM_KUNCI } from './state.js';

/**
 * Build the state a named shot shows, and the dialogue line over it.
 * Unknown names fall back to the opening night.
 */
export function stageShot(name) {
  const state = createGameState();
  if (name === 'lentera') {
    useItemOn(state, ITEM_KOREK, 'lentera');
    return { state, line: { speaker: 'Pak Darno', text: 'Nah, begitu! Lentera menyala, malam pun kalah. Terima kasih, Nak.' } };
  }
  if (name === 'kopi') {
    useItemOn(state, ITEM_KOREK, 'lentera');
    useItemOn(state, ITEM_KOIN, 'teko');
    return { state, line: { speaker: 'Pak Darno', text: 'Koin diterima. Ini kopimu, panas, gula secukupnya. Hati-hati, jangan sampai tumpah.' } };
  }
  if (name === 'tamat') {
    useItemOn(state, ITEM_KOREK, 'lentera');
    useItemOn(state, ITEM_KOIN, 'teko');
    useItemOn(state, ITEM_KOPI, 'darno');
    useItemOn(state, ITEM_KUNCI, 'laci');
    readLetter(state);
    return { state, line: { speaker: '—', text: 'Kamu membuka surat itu perlahan...' }, showEnding: true };
  }
  // 'awal' and anything else: the opening night, lantern still dark.
  clickHotspot(state, 'darno');
  return { state, line: { speaker: 'Pak Darno', text: 'Malam, Nak. Warung baru buka, kopinya masih panas. Duduk dulu, jangan buru-buru.' } };
}

export { ITEM_KOIN, ITEM_KOREK, ITEM_KOPI, ITEM_KUNCI };
