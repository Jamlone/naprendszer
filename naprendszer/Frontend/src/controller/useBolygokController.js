import { useEffect, useState } from 'react';
import { bolygokLekerdez, tipusokLekerdez } from '../model/api.js';

// Szám megjelenítése magyar formában (0.055 -> 0,055)
export const szamKiir = (ertek) =>
  Number(ertek).toLocaleString('hu-HU', { maximumFractionDigits: 5 });

// A Nap fénye 1 nap alatt ér ide (a feladat szerint), így a
// Földtől mért relatív távolság megegyezik az utazás napjainak számával.
export function utazasiIdo(foldTavolsag) {
  const tav = Number(foldTavolsag);
  if (tav < 1) return 'Kevesebb mint 1 nap';
  return `Több mint ${Math.floor(tav)} nap kellene`;
}

export default function useBolygokController() {
  const [bolygok, setBolygok] = useState([]);
  const [tipusok, setTipusok] = useState([]);
  const [betolt, setBetolt] = useState(true);
  const [hiba, setHiba] = useState('');

  useEffect(() => {
    let megszakitva = false;
    async function adatok() {
      try {
        const [b, t] = await Promise.all([bolygokLekerdez(), tipusokLekerdez()]);
        if (!megszakitva) {
          setBolygok(b);
          setTipusok(t);
        }
      } catch (e) {
        if (!megszakitva) setHiba(e.message);
      } finally {
        if (!megszakitva) setBetolt(false);
      }
    }
    adatok();
    return () => {
      megszakitva = true;
    };
  }, []);

  const tipusNeve = (id) =>
    tipusok.find((t) => t.tipus_id === id)?.tipus_neve ?? 'Ismeretlen típus';

  const utazas = (bolygo) => window.alert(utazasiIdo(bolygo.fold_tavolsag));

  return { bolygok, betolt, hiba, tipusNeve, utazas };
}
