// Warung Lentera: bootstrap. Wires the painted canvas, the hotspot buttons,
// the dialogue box and the inventory strip together, and keeps the night
// animated until the letter is read.
import { createGameState, hasItem, resetGameState } from './state.js';
import { paintScene } from './scene.js';
import { clickHotspot, useItemOn } from './puzzle.js';
import { ensureAudio, playClick, playResultSound, startRadio, stopRadio } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const statusEl = document.getElementById('status');
const tooltipEl = document.getElementById('tooltip');
const endingEl = document.getElementById('ending');
const stageEl = document.getElementById('stage');

const state = createGameState();
let startedAt = 0;

/** Show a dialogue line in the box and in the screen-reader status. */
function showLine(speaker, text) {
  speakerEl.textContent = speaker;
  lineEl.textContent = text;
  statusEl.textContent = `${speaker}: ${text}`;
}

/** Refresh the inventory strip: which slots show, which one is selected. */
function refreshInventory() {
  for (const slot of document.querySelectorAll('#inventory .slot')) {
    const item = slot.dataset.item;
    slot.hidden = !hasItem(state, item);
    slot.classList.toggle('selected', state.selected === item);
    slot.disabled = !hasItem(state, item);
  }
}

/** Apply one puzzle result: sound, line, and the ending when it comes. */
function applyResult(result) {
  if (!result) return;
  playResultSound(result.sound);
  showLine(result.speaker, result.text);
  refreshInventory();
  if (state.finished) {
    window.setTimeout(() => {
      endingEl.hidden = false;
    }, 900);
  }
}

/** One hotspot click: use the selected item, or just look and talk. */
function onHotspot(target, button) {
  ensureAudio();
  const result = state.selected
    ? useItemOn(state, state.selected, target)
    : clickHotspot(state, target);
  state.selected = null;
  applyResult(result);
  button.blur();
}

/** Wire every hotspot button: click, hover label, keyboard focus. */
function wireHotspots() {
  for (const button of document.querySelectorAll('#hotspots .hotspot')) {
    const target = button.dataset.target;
    button.addEventListener('click', () => onHotspot(target, button));
    button.addEventListener('mouseenter', (event) => showTooltip(button, event));
    button.addEventListener('mousemove', (event) => moveTooltip(event));
    button.addEventListener('mouseleave', () => {
      tooltipEl.hidden = true;
    });
  }
}

function showTooltip(button, event) {
  tooltipEl.textContent = button.querySelector('.tag').textContent;
  tooltipEl.hidden = false;
  moveTooltip(event);
}

function moveTooltip(event) {
  const rect = stageEl.getBoundingClientRect();
  tooltipEl.style.left = `${event.clientX - rect.left + 14}px`;
  tooltipEl.style.top = `${event.clientY - rect.top + 10}px`;
}

/** Wire the inventory slots: click to pick an item up or put it down. */
function wireInventory() {
  for (const slot of document.querySelectorAll('#inventory .slot')) {
    slot.addEventListener('click', () => {
      ensureAudio();
      const item = slot.dataset.item;
      if (!hasItem(state, item)) return;
      state.selected = state.selected === item ? null : item;
      playClick();
      refreshInventory();
    });
  }
}

/** Keyboard: 1-4 pick an item, Escape puts it down, R restarts the night. */
function wireKeyboard() {
  const order = ['koin', 'korek', 'kopi', 'kunci'];
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      state.selected = null;
      refreshInventory();
      return;
    }
    if (event.key.toLowerCase() === 'r' && state.finished) {
      restartNight();
      return;
    }
    const index = ['1', '2', '3', '4'].indexOf(event.key);
    if (index !== -1 && hasItem(state, order[index])) {
      state.selected = state.selected === order[index] ? null : order[index];
      refreshInventory();
    }
  });
}

/** The letter in the drawer ends the night; restart begins a fresh one. */
function wireEnding() {
  document.getElementById('restart').addEventListener('click', () => restartNight());
}

function restartNight() {
  stopRadio();
  resetGameState(state);
  endingEl.hidden = true;
  showLine('Pak Darno', 'Malam, Nak. Warung baru buka, kopinya masih panas. Duduk dulu, jangan buru-buru.');
  refreshInventory();
}

/** The animation loop: repaint the night every frame. */
function frame(now) {
  if (!startedAt) startedAt = now;
  paintScene(ctx, state, now - startedAt);
  window.requestAnimationFrame(frame);
}

/** Start: a ?shot= name stages a real play-through for screenshots. */
function start() {
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot) {
    const staged = stageShot(shot);
    Object.assign(state, staged.state);
    showLine(staged.line.speaker, staged.line.text);
    if (staged.showEnding) {
      state.finished = true;
      endingEl.hidden = false;
    }
    if (state.radioOn) startRadio();
  }
  wireHotspots();
  wireInventory();
  wireKeyboard();
  wireEnding();
  refreshInventory();
  window.requestAnimationFrame(frame);
}

start();
