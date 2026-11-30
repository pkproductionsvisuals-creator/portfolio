import { useSyncExternalStore } from 'react';

/**
 * Guarda qual vídeo tem o som ligado. Só um de cada vez:
 * ao ligar o som de um vídeo, todos os outros ficam em silêncio.
 */
let current = null;
const listeners = new Set();

export function setAudioFocus(id) {
  if (current === id) return;
  current = id;
  listeners.forEach((l) => l());
}

export function releaseAudioFocus(id) {
  if (current === id) setAudioFocus(null);
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useAudioFocus() {
  return useSyncExternalStore(subscribe, () => current, () => null);
}
