/* CappyTripKit – kosztorys i rozliczenie; wszystkie kwoty w groszach (liczby całkowite). Bez ekranu, działa też w Node. */
(function (g) {
  'use strict';
  const K = g.KOS = {}; K.gr = s => { const m = /^\s*(\d{1,7})(?:[.,](\d{1,2}))?\s*(?:zł|pln)?\s*$/i.exec(String(s).replace(/(\d)[ \u00a0](?=\d{3})/g, '$1')); return m ? m[1] * 100 + +(m[2] || '0').padEnd(2, '0') : null; }; K.zl = (x, pl = true) => { const a = Math.abs(x), c = String(Math.floor(a / 100)).replace(/\B(?=(\d{3})+$)/g, pl ? '\u00a0' : ','), r = a % 100; return (x < 0 ? '−' : '') + c + (r ? (pl ? ',' : '.') + String(r).padStart(2, '0') : '') + (pl ? '\u00a0zł' : '\u00a0PLN'); };
  /* k: {costs: [{typ: 'stale'|'osoba', kwota, ulg, opiek}], dopl, rez (%), zaokr (grosze)}; n uczniów, u z ulgą, o opiekunów
     Bilety opiekunów i koszty stałe dzielą się po równo na uczniów. Zaokrąglenie zawsze w górę. */
  K.cena = (k, n, u, o) => { if (!n) return { pelna: 0, ulgowa: 0, razem: 0, zebrane: 0, stale: 0 }; const st = k.costs.filter(c => c.typ === 'stale').reduce((a, c) => a + c.kwota, 0) + k.costs.filter(c => c.typ === 'osoba' && c.opiek).reduce((a, c) => a + c.kwota * o, 0), wsp = Math.max(0, st - k.dopl), os = z => k.costs.filter(c => c.typ === 'osoba').reduce((a, c) => a + (z && c.ulg != null ? c.ulg : c.kwota), 0), zo = Math.max(1, k.zaokr), li = z => Math.ceil(((wsp + os(z) * n) * (100 + k.rez)) / (100 * n * zo) - 1e-9) * zo, pelna = li(false), ulgowa = li(true), razem = st + os(false) * (n - u) + os(true) * u; return { pelna, ulgowa, razem, zebrane: pelna * (n - u) + ulgowa * u, stale: st }; };
  K.scenariusze = (k, n, u, o) => [...new Set([.7, .8, .9, 1].map(p => Math.max(1, Math.round(n * p))))].map(m => ({ n: m, ...K.cena(k, m, Math.min(m, Math.round(u * m / n)), o) }));
  /* bilans = wpłaty + dopłaty − wydatki; zwrot po równo dla wpłacających, w dół do groszy */
  K.bilans = (wplaty, dopl, wydatki) => { const w = wplaty.reduce((a, b) => a + b, 0), y = wydatki.reduce((a, b) => a + b, 0), b = w + dopl - y, n = wplaty.filter(x => x > 0).length, na = !n ? 0 : b >= 0 ? Math.floor(b / n) : -Math.ceil(-b / n); return { wplaty: w, wydatki: y, bilans: b, osob: n, na, reszta: b - na * n }; };
  if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
