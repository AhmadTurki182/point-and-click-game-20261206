// Warung Lentera: every line anyone says. Pak Darno remembers what the player
// already did, so the same click answers differently as the night goes on.
import { ITEM_KOPI } from './state.js';

export const SPEAKER_DARNO = 'Pak Darno';
export const SPEAKER_YOU = 'Kamu';
export const SPEAKER_STORY = '—';

const LINES = {
  intro: {
    speaker: SPEAKER_DARNO,
    text: 'Malam, Nak. Warung baru buka, kopinya masih panas. Duduk dulu, jangan buru-buru.',
  },
  lanternDark: {
    speaker: SPEAKER_STORY,
    text: 'Lentera kertas itu padam. Kalau dinyalakan, warung ini jadi terang lagi.',
  },
  lanternLit: {
    speaker: SPEAKER_DARNO,
    text: 'Nah, begitu! Lentera menyala, malam pun kalah. Terima kasih, Nak.',
  },
  lanternAlready: {
    speaker: SPEAKER_DARNO,
    text: 'Lenteranya sudah menyala terang. Lihat, kunang-kunang saja iri.',
  },
  tekoPlain: {
    speaker: SPEAKER_STORY,
    text: 'Teko kopi Pak Darno, hitam legam dan masih mengepul. Aromanya saja sudah bikin melek.',
  },
  coffeeBought: {
    speaker: SPEAKER_DARNO,
    text: 'Koin diterima. Ini kopimu, panas, gula secukupnya. Hati-hati, jangan sampai tumpah.',
  },
  coffeeAlready: {
    speaker: SPEAKER_STORY,
    text: 'Kopimu sudah di tangan. Teko itu menunggu pembeli berikutnya.',
  },
  coffeeNoCoin: {
    speaker: SPEAKER_DARNO,
    text: 'Kopi sebiji koin, Nak. Bukan mahal, tapi warung ini hidup dari koin-koin itu.',
  },
  darnoFirst: {
    speaker: SPEAKER_DARNO,
    text: 'Saya Darno. Warung ini sudah tiga puluh tahun di sini, sejak jalan ini masih tanah.',
  },
  darnoCoffee: {
    speaker: SPEAKER_DARNO,
    text: 'Wah, kopi untuk saya? Sudah lama tidak ada yang membelikan saya kopi... Terima kasih, Nak. Ini, kunci laci saya. Ada surat di dalamnya, sudah lama saya tunggu ada yang membacanya.',
  },
  darnoAfterKey: {
    speaker: SPEAKER_DARNO,
    text: 'Laci di bawah meja, Nak. Kuncinya sudah di tanganmu. Bacalah surat itu baik-baik.',
  },
  darnoPlain: {
    speaker: SPEAKER_DARNO,
    text: 'Malam ini sepi, Nak. Tapi warung yang sepi pun tetap harus menyala.',
  },
  drawerLocked: {
    speaker: SPEAKER_STORY,
    text: 'Laci terkunci rapat. Kuncinya entah di mana — mungkin Pak Darno menyimpannya.',
  },
  drawerOpened: {
    speaker: SPEAKER_STORY,
    text: 'Kunci berputar, laci terbuka. Di dalamnya: sepucuk surat, kertasnya sudah menguning.',
  },
  drawerEmpty: {
    speaker: SPEAKER_STORY,
    text: 'Laci itu kini kosong. Suratnya sudah dibaca, dan malam terasa lebih ringan.',
  },
  radioOn: {
    speaker: SPEAKER_STORY,
    text: 'Radio tua berderit, lalu mengalun lagu lama. Pak Darno ikut bersenandung pelan.',
  },
  radioOff: {
    speaker: SPEAKER_STORY,
    text: 'Radio dimatikan. Malam kembali sunyi, hanya suara jangkrik dan motor lewat.',
  },
  wrongItem: {
    speaker: SPEAKER_STORY,
    text: 'Benda itu tidak cocok dipakai di sini.',
  },
  letterRead: {
    speaker: SPEAKER_STORY,
    text: 'Kamu membuka surat itu perlahan...',
  },
};

/** The line for a key, as a fresh object the caller may show. */
export function lineFor(key) {
  const line = LINES[key] ?? LINES.intro;
  return { speaker: line.speaker, text: line.text };
}

/**
 * What Pak Darno says when talked to: he remembers the coffee, the key and
 * the letter, and never repeats a thank-you he already gave.
 */
export function talkLine(state) {
  if (state.letterRead) return lineFor('darnoPlain');
  if (state.hasKey && !state.drawerOpen) return lineFor('darnoAfterKey');
  if (state.talked === 0) return lineFor('darnoFirst');
  return lineFor('darnoPlain');
}

/** The line shown when the player hands Pak Darno the hot coffee. */
export function giveCoffeeLine(state) {
  return hasCoffeeToGive(state) ? lineFor('darnoCoffee') : lineFor('darnoPlain');
}

function hasCoffeeToGive(state) {
  return state.items.includes(ITEM_KOPI);
}
