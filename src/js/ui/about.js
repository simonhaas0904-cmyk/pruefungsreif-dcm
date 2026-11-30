'use strict';
/* ================= ÜBER DIESE APP ================= */
const SOURCES = [
  ['Destatis: Inflationsrate November 2026','https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_417_611.html'],
  ['Destatis: Bruttoinlandsprodukt 3. Quartal 2026','https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/11/PD26_409_811.html'],
  ['EZB: Leitzinsen der EZB (Primärquelle)','https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.de.html'],
  ['Bundesagentur für Arbeit: Arbeitsmarkt im September 2026','https://www.arbeitsagentur.de/presse/2026-37-arbeitsmarkt-im-september-2026'],
  ['Gemeinschaftsdiagnose der Wirtschaftsforschungsinstitute','https://gemeinschaftsdiagnose.de/'],
  ['GTAI: Handelsabkommen USA–EU','https://www.gtai.de/de/trade/eu/zoll/handelsabkommen-usa-eu-1917402'],
  ['IHK Berlin: EU-US-Handelsabkommen','https://www.ihk.de/berlin/service-und-beratung/international/aktuelles-zur-aussenwirtschaft/eu-us-handelsabkommen-7127598'],
  ['EUR-Lex: KI-Verordnung (EU) 2024/1689 (AI Act)','https://eur-lex.europa.eu/eli/reg/2024/1689/oj'],
  ['Heuking: KI-Omnibus 2026 – Trilog-Einigung zu den AI-Act-Fristen','https://www.heuking.de/de/news-events/newsletter-fachbeitraege/artikel/ki-omnibus-2026-trilog-einigung-zur-aenderung-des-ai-act-bringt-laengere-fristen-und-weniger-buerokratie.html'],
  ['EUR-Lex: Richtlinie (EU) 2023/2673 (Widerrufsbutton)','https://eur-lex.europa.eu/eli/dir/2023/2673/oj'],
  ['Noerr: CSDDD-Änderungsrichtlinie (EU) 2026/470 im Amtsblatt','https://www.noerr.com/de/insights/csddd-anderungsrichtlinie-im-amtsblatt-der-europaischen-union-veroffentlicht'],
  ['DIHK: Das Lieferkettengesetz soll geändert werden','https://www.dihk.de/de/serviceportal/fuer-gewerbetreibende-unternehmer/recht-regeln-und-sicherheit/das-lieferkettengesetz-soll-geaendert-werden--141680'],
  ['Bundestag: Modernisierung des Produkthaftungsrechts (10/2026)','https://www.bundestag.de/dokumente/textarchiv/2026/kw41-de-produkthaftungsrecht-1222456'],
  ['IHK Lippe: Greenwashing verboten – UWG-Änderung','https://www.ihk.de/lippe-detmold/hauptnavigation/beraten-und-informieren/umweltschutz/aktuelles1/greenwashing-verboten-uwg-6956954'],
  ['KPMG: Investitionssofortprogramm (Körperschaftsteuer ab 2028)','https://kpmg.com/de/de/home/themen/2025/06/stinvssfortp-beschluss-bundestag.html'],
  ['krankenkassen.de: Rechengrößen der Sozialversicherung 2027','https://www.krankenkassen.de/gesetzliche-krankenkassen/system-gesetzliche-krankenversicherung/sozialversicherung-rechengroessen-beitragsbemessungsgrenze-versicherungspflichtgrenze/rechengroessen-2027/'],
  ['Minijob-Zentrale: Mindestlohn und Minijob-Grenze 2026/2027','https://magazin.minijob-zentrale.de/minijob-mindestlohn-2026-2027/'],
  ['PwC: Aktivrentengesetz','https://blogs.pwc.de/de/steuern-und-recht/article/252486/gesetz-zur-steuerlichen-foerderung-von-arbeitnehmerinnen-und-arbeitnehmern-im-rentenalter-aktivrentengesetz/'],
  ['Sparkasse: Neues in 2026 (Grundfreibetrag, Mindestlohn)','https://www.sparkasse.de/aktuelles/neues-in-2026.html']
];
function openAbout(){
  const body=h(`<div class="stack about">
    <div class="panel about-hero">
      <svg class="about-icon" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="prLogoAbout" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17507D"/><stop offset=".55" stop-color="#092742"/><stop offset="1" stop-color="#071D31"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#prLogoAbout)"/><rect x=".5" y=".5" width="63" height="63" rx="14.5" fill="none" stroke="#FBFBFA" stroke-opacity=".14"/><rect x="14" y="16" width="30" height="36" rx="5" fill="#2B6E9C" transform="rotate(-12 29 34)"/><rect x="20" y="13" width="30" height="36" rx="5" fill="#FBFBFA"/><rect x="24" y="27" width="22" height="9" rx="2.5" fill="#D2F000" transform="rotate(-6 35 31.5)"/><path d="M27 31l5 5 10-11" fill="none" stroke="#092742" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <div><b class="about-name">Prüfungsreif</b><span class="muted">Version ${APP_VERSION} · Inhalte Stand ${CONTENT_STAND}</span></div>
    </div>
    <div class="panel">
      <p>Prüfungsreif bereitet dich auf die mündliche Abschlussprüfung in Digital Commerce Management an der DHBW Mannheim vor: <b>Üben</b> fragt Begriffe ab und plant die Wiederholungen, <b>Prüfung</b> simuliert das Gespräch mit Nachfragen, <b>Lernen</b> ist das Nachschlagewerk, <b>Fortschritt</b> zeigt deine Lücken.</p>
    </div>
    <section class="panel about-sec" aria-labelledby="abOrigin"><h3 id="abOrigin">Herkunft und Gewähr</h3>
      <p>${esc(HERKUNFT)}</p>
      <p class="fine">Prüfungsreif ist kein Angebot der DHBW Mannheim und ersetzt keine Vorlesungsunterlagen. Maßgeblich sind Vorlesung, Skripte und Prüfungsordnung. Die Inhalte haben den Stand vom ${CONTENT_STAND} und werden nicht weiter gepflegt; Werte, die sich jährlich ändern, sind mit ihrem Stand angegeben. Stellen mit „Bitte prüfen“ vor der Prüfung nachschlagen.</p></section>
    <section class="panel about-sec" aria-labelledby="abPrivacy"><h3 id="abPrivacy">Datenschutz</h3>
      <p>Dein Lernstand bleibt auf diesem Gerät im Speicher deines Browsers. Es gibt keine Konten, kein Tracking, keine Cookies und keinen Server, an den die App Daten schickt.</p>
      <p class="fine">Die Website wird über GitHub Pages ausgeliefert. Dabei verarbeitet GitHub technisch notwendige Zugriffsdaten wie die IP-Adresse (<a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">Datenschutzerklärung von GitHub</a>). Links zu Quellen führen auf fremde Websites.</p></section>
    <section class="panel about-sec" aria-labelledby="abShare"><h3 id="abShare">App weitergeben</h3>
      <p>Für den nächsten Jahrgang oder den Kurs-Chat: QR-Code und Link zur App, auch als Plakat zum Drucken.</p>
      <div class="row mt-2"><button class="btn" type="button" id="abShareBtn">${ico('share')}QR-Code und Link</button></div></section>
    <details class="panel acc"><summary>${CHEV}<h3>Quellen zur aktuellen Lage</h3></summary><div class="acc-b">
      <ul class="about-list">${SOURCES.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul></div></details>
    <details class="panel acc"><summary>${CHEV}<h3>Lizenzen</h3></summary><div class="acc-b">
      <ul class="about-list"><li>Schrift <b>Inter</b> · Copyright 2016 The Inter Project Authors (github.com/rsms/inter) · SIL Open Font License 1.1${IS_BUILD?' (<a href="LICENSE-Inter-OFL.txt" target="_blank" rel="noopener">Lizenztext</a>)':''}</li></ul></div></details>
    <details class="panel acc"><summary>${CHEV}<h3>Tastaturkürzel</h3></summary><div class="acc-b">
      <ul class="about-list"><li><kbd>Leertaste</kbd> oder <kbd>Enter</kbd> Antwort aufdecken (Üben)</li><li><kbd>1</kbd>–<kbd>4</kbd> Bewerten beim Üben</li><li><kbd>1</kbd> nicht gewusst · <kbd>2</kbd> gewusst · <kbd>Enter</kbd> nächster Begriff (Prüfung)</li><li><kbd>P</kbd> Prüfung pausieren</li><li><kbd>Esc</kbd> Dialog schließen</li><li>Pfeiltasten in Auswahllisten</li></ul></div></details>
  </div>`);
  $('#abShareBtn',body).addEventListener('click',openShareApp);
  openSheet('Über diese App', body, {size:'m', cls:'dlg-about'});
}
SETTINGS_EXT.push(()=>{
  const el=setRow({label:'Über diese App', ctl:`<div><button class="btn" type="button">Infos und Quellen</button></div>`});
  $('button',el).addEventListener('click',()=>openAbout());
  return el;
});
