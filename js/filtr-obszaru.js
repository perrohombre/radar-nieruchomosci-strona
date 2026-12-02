// Filtr obszaru (powiaty / gminy) – sama logika, bez DOM-u i bez stylu.
// Stan to zbiór wybranych wartości; pusty zbiór = brak filtra (wszystkie oferty).
// Oferta pasuje, gdy jej powiat LUB gmina jest w zbiorze (logika OR).
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FiltrObszaru = api;
})(typeof self !== 'undefined' ? self : this, function () {
  function utworz(poczatkowe) {
    return new Set((poczatkowe || []).filter(Boolean));
  }
  // Przełącza wartość; zwraca true, jeśli po operacji jest wybrana.
  function przelacz(stan, wartosc) {
    if (!wartosc) return false;
    if (stan.has(wartosc)) { stan.delete(wartosc); return false; }
    stan.add(wartosc);
    return true;
  }
  function ustaw(stan, wartosc, wlaczona) {
    if (!wartosc) return;
    if (wlaczona) stan.add(wartosc); else stan.delete(wartosc);
  }
  function pasuje(oferta, stan) {
    if (!stan || stan.size === 0) return true;
    const l = (oferta && oferta.location) || {};
    return stan.has(l.powiat) || stan.has(l.gmina);
  }
  function filtruj(oferty, stan) {
    return !stan || stan.size === 0 ? oferty : oferty.filter(o => pasuje(o, stan));
  }
  // Zostawia tylko wartości, które nadal istnieją na liście dostępnych opcji.
  function przytnij(stan, dostepne) {
    const ok = new Set(dostepne);
    for (const v of [...stan]) if (!ok.has(v)) stan.delete(v);
  }
  return { utworz, przelacz, ustaw, pasuje, filtruj, przytnij };
});
