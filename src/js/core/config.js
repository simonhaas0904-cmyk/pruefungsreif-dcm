'use strict';
/* ================= KONFIGURATION ================= */
const APP_VERSION = '2.4.0';
const CONTENT_STAND = '30.11.2026';
/* true nur im ausgelieferten Build (scripts/build.mjs) – schaltet Service Worker und Offline-Modus ein */
const IS_BUILD = false;
/* Build-Kennung (setzt scripts/build.mjs, = Cache-Version des Service Workers) – für den Update-Hinweis */
const BUILD_ID = 'dev';
/* Herkunft (Entscheidung Nutzer 30.11.2026): inoffiziell, anonym, einmalige Weitergabe – keine Pflege, kein Kontakt */
/* Feste Adresse der veröffentlichten App (G1) – nie ändern, der Lernstand hängt an ihr. Für QR-Code (U5) und Lerngruppen-Links (U4). */
const APP_URL = 'https://simonhaas0904-cmyk.github.io/pruefungsreif-dcm/';
const KERN_QUELLE = 'ausgewählt vom Jahrgang 2023 (Abschluss 2026) anhand echter Prüfungsprotokolle';
const HERKUNFT = 'Inoffizielle Lernhilfe, weitergegeben vom DCM-Jahrgang 2023 (Abschluss 2026) an den Jahrgang 2024 (Abschluss 2027). Nutzung freiwillig, keine Gewähr.';
const CATS = {
  strategie:"Strategie & Markt", marketing:"Marketing & Handel", digital:"Digitalisierung & Daten",
  finanzierung:"Finanzierung & Investition", rechnungswesen:"Rechnungswesen & Controlling",
  personal:"Personal & Führung", projekt:"Projekt- & Prozessmanagement", logistik:"Handel-Operations & Logistik",
  vwl:"Volkswirtschaft & Arbeitsmarkt", recht:"Wirtschaftsrecht", aktuell:"Aktuelle Wirtschaftslage"
};
const CAT_ORDER = ["rechnungswesen","recht","vwl","strategie","marketing","digital","finanzierung","personal","projekt","logistik","aktuell"];
const CAT_CODE = {strategie:"STR",marketing:"MKT",digital:"DIG",finanzierung:"FIN",rechnungswesen:"REW",personal:"PER",projekt:"PRJ",logistik:"LOG",vwl:"VWL",recht:"REC",aktuell:"AKT"};
const BY_ID = Object.fromEntries(TERMS.map(t=>[t.id,t]));
const BY_TITLE = Object.fromEntries(TERMS.map(t=>[t.t,t]));
const CLASSICS = TERMS.filter(t=>t.f);
/* Verwandte Begriffe in beide Richtungen (aus r) – für den Gesprächsfluss in der Simulation */
const REL = {};
TERMS.forEach(t=>(t.r||[]).forEach(x=>{ const o=BY_TITLE[x]||BY_ID[x]; if(!o || o.id===t.id) return; (REL[t.id] ||= new Set()).add(o.id); (REL[o.id] ||= new Set()).add(t.id); }));

/* Katalognummern stabil nach Reihenfolge in TERMS je Kategorie */
const CALL_NO = {};
(function(){ const n={}; TERMS.forEach(t=>{ n[t.c]=(n[t.c]||0)+1; CALL_NO[t.id]=`${CAT_CODE[t.c]}·${String(n[t.c]).padStart(3,'0')}`; }); })();
