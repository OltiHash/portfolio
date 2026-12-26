'use client';
import { useSyncExternalStore } from 'react';
import type { Lang } from '@/lib/content';

const KEY = 'oy-lang';
const listeners = new Set<() => void>();
let chosen: Lang | null = null;

function read(): Lang {
  if (chosen) return chosen;
  const asked = new URLSearchParams(location.search).get('lang');
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {}
  const pick = asked ?? saved ?? (navigator.language.startsWith('sq') ? 'sq' : 'en');
  chosen = pick === 'sq' ? 'sq' : 'en';
  return chosen;
}

export function setLang(lang: Lang) {
  chosen = lang;
  try {
    localStorage.setItem(KEY, lang);
  } catch {}
  listeners.forEach((l) => l());
}

export function useLang(): Lang {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => 'en',
  );
}
