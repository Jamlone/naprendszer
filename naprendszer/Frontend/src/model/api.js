// MODEL: itt van minden kommunikáció a backenddel (REST API)
const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

async function kerdez(utvonal, opciok) {
  let valasz;
  try {
    valasz = await fetch(`${API}${utvonal}`, opciok);
  } catch {
    throw new Error('A szerver nem érhető el. Fut a backend?');
  }
  let adat = null;
  try {
    adat = await valasz.json();
  } catch {
    /* nincs JSON törzs */
  }
  if (!valasz.ok) {
    throw new Error(adat?.error || adat?.message || 'Ismeretlen hiba történt.');
  }
  return adat;
}

export const bolygokLekerdez = () => kerdez('/bolygok');

export const tipusokLekerdez = () => kerdez('/tipusok');

export const bolygoTorol = (id) =>
  kerdez(`/torles/${encodeURIComponent(id)}`, { method: 'DELETE' });

export const bolygoFelvesz = (bolygo) =>
  kerdez('/ujbolygo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bolygo)
  });
