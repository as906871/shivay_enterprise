import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { DEFAULTS } from '../data/defaults';

let cache = null;
let pending = null;

/** Call after the admin changes content so the public page refetches. */
export function invalidateEntries() {
  cache = null;
}

function loadAll() {
  if (cache) return Promise.resolve(cache);
  if (!pending) {
    pending = api('/entries')
      .then((rows) => (cache = rows))
      .catch(() => (cache = []))
      .finally(() => (pending = null));
  }
  return pending;
}

/**
 * Entries for one public section; falls back to sample content when none are published.
 * Returns null while the first request is in flight.
 */
export function useEntries(section) {
  const [items, setItems] = useState(() => pick(cache, section));

  useEffect(() => {
    let alive = true;
    loadAll().then((rows) => alive && setItems(pick(rows, section)));
    return () => {
      alive = false;
    };
  }, [section]);

  return items;
}

function pick(rows, section) {
  if (!rows) return null;
  const own = rows.filter((r) => r.section === section);
  return own.length ? own : DEFAULTS[section];
}
