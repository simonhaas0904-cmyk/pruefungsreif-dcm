'use strict';
/* ================= EXPORT / IMPORT ================= */
/* Echtes Kalenderdatum JJJJ-MM-TT (kein 2026-13-45) */
function validISODate(v){ if(typeof v!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false; const [y,m,d]=v.split('-').map(Number); const t=new Date(y,m-1,d); return t.getFullYear()===y && t.getMonth()===m-1 && t.getDate()===d; }
function b64encode(str){ const bytes=new TextEncoder().encode(str); let bin=''; bytes.forEach(b=>bin+=String.fromCharCode(b)); return btoa(bin); }
function b64decode(b64){ const bin=atob(b64); const bytes=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i); return new TextDecoder().decode(bytes); }
function exportCode(){ const p=cleanProfile(S.profile); return 'PR1.' + b64encode(JSON.stringify(Object.assign({cards:S.cards, days:S.days, exams:S.exams, examDate:S.settings.examDate}, p?{profile:p}:{}))); }
function importCode(code){
  code=(code||'').trim().replace(/\s+/g,'');
  if(!code.startsWith('PR1.')) throw new Error('Das ist kein Prüfungsreif-Code. Er beginnt immer mit „PR1.“.');
  let data; try{ data=JSON.parse(b64decode(code.slice(4))); }catch(e){ throw new Error('Der Code ist unvollständig oder beschädigt. Kopiere ihn bitte noch einmal komplett.'); }
  if(!data || typeof data!=='object' || !data.cards || typeof data.cards!=='object' || Array.isArray(data.cards)) throw new Error('Im Code wurde kein Lernstand gefunden.');
  const cards={}; let n=0;
  const now=Date.now();
  Object.entries(data.cards).forEach(([id,r])=>{ if(BY_ID[id] && r && typeof r.b==='number'){ cards[id]={b:Math.max(0,Math.min(5,r.b|0)), due:+r.due||today(), seen:+r.seen||0, ok:+r.ok||0, ng:+r.ng||0, last:r.last??null, ...(Number.isFinite(r.first)?{first:r.first}:{}), ...(Number.isFinite(r.sureAt)?{sureAt:r.sureAt}:{}), ...(Number.isFinite(r.upAt)?{upAt:r.upAt}:{}), u:now}; n++; } });
  /* Import ersetzt den Lernstand: als neuer Stand markieren, damit andere Tabs ihn nicht überschreiben */
  /* Nur plausible Einträge übernehmen: Lerntage als Zahl ≥ 0, Simulationen mit Zeitstempel, Score 0–1 und Anzahl > 0 */
  const days={}; if(data.days && typeof data.days==='object' && !Array.isArray(data.days)) Object.entries(data.days).forEach(([k,v])=>{ if(/^\d+$/.test(k) && Number.isFinite(+v) && +v>=0) days[k]=Math.round(+v); });
  const exams=(Array.isArray(data.exams)?data.exams:[]).filter(e=>e && typeof e==='object' && Number.isFinite(e.ts) && e.ts>0 && Number.isFinite(e.score) && e.score>=0 && e.score<=1 && Number.isInteger(e.n) && e.n>0)
    .map(e=>({ts:e.ts, n:e.n, score:e.score, dur:Number.isFinite(e.dur)?e.dur:0, ...(e.m==='exam'||e.m==='time'?{m:e.m}:{}), ...(e.by==='partner'?{by:'partner'}:{}), items:Array.isArray(e.items)?e.items.filter(x=>Array.isArray(x) && BY_ID[x[0]] && [1,2,3].includes(x[1])):[]})).slice(-30);
  S.cards=cards; S.days=days; S.exams=exams;
  S.del={}; S.resetAt=now; pendingDays={};
  if(validISODate(data.examDate)) S.settings.examDate=data.examDate;
  /* Einstiegs-Notizen nur übernehmen, wenn der Code welche enthält – sonst bleiben die vorhandenen */
  const prof=cleanProfile(data.profile); if(prof) S.profile=Object.assign(prof,{u:now});
  save(); return n;
}
/* ---- Sicherungsdatei (Go-Live G5) ----
   JSON mit Kopfdaten und dem bekannten PR1-Code: dieselbe Prüf- und Import-Logik wie beim Code.
   Liest auch ältere .txt-Sicherungen, die nur den Code enthalten. */
function backupFileName(){ return `pruefungsreif-sicherung-${localISO()}.${IN_ARTIFACT()?'txt':'json'}`; }
function backupFileText(){
  return JSON.stringify({app:'Prüfungsreif', art:'Sicherung', erstellt:new Date().toISOString(), version:APP_VERSION,
    begriffe:Object.keys(S.cards).length, hinweis:'In Prüfungsreif unter Einstellungen › Sicherungsdatei laden wiederherstellen.', code:exportCode()}, null, 1);
}
/* Prüft eine Sicherung ohne sie zu übernehmen → {code, n, created} oder Fehler */
function parseBackup(text){
  text=String(text||'').replace(/^﻿/,'').trim();
  let code=text, created=null;
  if(text.startsWith('{')){
    let o; try{ o=JSON.parse(text); }catch(e){ throw new Error('Die Datei ist beschädigt oder keine Prüfungsreif-Sicherung.'); }
    if(!o || typeof o.code!=='string') throw new Error('In der Datei wurde kein Lernstand gefunden.');
    code=o.code; created=typeof o.erstellt==='string' ? o.erstellt : null;
  }
  code=code.replace(/\s+/g,'');
  if(!code.startsWith('PR1.')) throw new Error('Das ist keine Prüfungsreif-Sicherung.');
  let data; try{ data=JSON.parse(b64decode(code.slice(4))); }catch(e){ throw new Error('Die Sicherung ist unvollständig oder beschädigt.'); }
  if(!data || !data.cards || typeof data.cards!=='object' || Array.isArray(data.cards)) throw new Error('In der Datei wurde kein Lernstand gefunden.');
  const n=Object.entries(data.cards).filter(([id,r])=>BY_ID[id] && r && typeof r.b==='number').length;
  return {code, n, created};
}
/* Datei anbieten (iPad: Teilen-Blatt → „In Dateien sichern“) – Rückgabe wie offerFile */
async function backupToFile(onDone){ return offerFile(backupFileName(), backupFileText(), IN_ARTIFACT()?'text/plain':'application/json', ()=>{ markBackup(); if(onDone) onDone(); }); }
function backupResultText(ok){ return ok===true ? 'Sicherungsdatei erstellt. Lege sie zum Beispiel in iCloud Drive oder „Auf meinem iPad“ ab.' : ok==='declined' ? 'Speichern abgebrochen.' : 'Hier lässt sich keine Datei speichern – nutze den Code.'; }

SETTINGS_EXT.push(()=>{
  const el=setRow({label:'Lernstand sichern',
    hint:'Dein Lernstand liegt nur in diesem Browser. Sichere ihn ab und zu als Datei – für einen Gerätewechsel oder falls der Browser Daten löscht (Safari tut das bei Websites, die 7 Tage nicht geöffnet wurden; auf dem Home-Bildschirm installiert nicht). Ohne Konto, ohne Cloud.',
    ctl:`<div class="row"><button class="btn primary" type="button" id="expFile">Als Datei sichern</button><button class="btn" type="button" id="impFileBtn">Sicherungsdatei laden</button>
      <input type="file" id="impFile" accept=".json,.txt,application/json,text/plain" hidden></div>
    <div id="impFileBox" class="imp-file" hidden><p class="hint" id="impFileInfo"></p><button class="btn" type="button" id="impFileGo">Lernstand aus der Datei wiederherstellen</button></div>
    <p class="hint" id="ioFileStatus" role="status"></p>
    <details class="imp-code"><summary>Oder per Code übertragen</summary>
    <div class="stack mt-2"><div class="row"><button class="btn" type="button" id="expBtn">Code erzeugen und kopieren</button></div>
    <label class="sr-only" for="expOut">Dein Fortschritts-Code</label><textarea id="expOut" rows="3" readonly hidden></textarea>
    <label for="impIn" class="hint set-sub">Code von einem anderen Gerät einfügen:</label>
    <textarea id="impIn" rows="3" placeholder="PR1.…"></textarea>
    <div class="row"><button class="btn" type="button" id="impBtn">Fortschritt importieren</button></div>
    <p class="hint" id="ioStatus" role="status"></p></div></details>`});
  const out=$('#expOut',el), st=$('#ioStatus',el), fst=$('#ioFileStatus',el);
  $('#expBtn',el).addEventListener('click',()=>{
    out.value=exportCode(); out.hidden=false; markBackup();
    const fallback=()=>{ out.focus(); out.select(); st.textContent='Code markiert – jetzt kopieren (Strg/Cmd + C).'; };
    try{ navigator.clipboard.writeText(out.value).then(()=>{ st.textContent=`Code kopiert (${Object.keys(S.cards).length} ${Object.keys(S.cards).length===1?'Begriff':'Begriffe'} mit Lernstand).`; }, fallback); }catch(e){ fallback(); }
  });
  $('#expFile',el).addEventListener('click',async ()=>{ fst.textContent=backupResultText(await backupToFile()); });
  /* Datei laden: erst lesen und zeigen, was drin ist – übernommen wird erst nach einem zweiten, ausdrücklichen Tipp */
  const fin=$('#impFile',el), box=$('#impFileBox',el), info=$('#impFileInfo',el), go=$('#impFileGo',el); let picked=null;
  $('#impFileBtn',el).addEventListener('click',()=>{ fin.value=''; fin.click(); });
  fin.addEventListener('change',()=>{
    const f=fin.files && fin.files[0]; if(!f) return; picked=null; box.hidden=true; fst.textContent='';
    if(f.size>5e6){ fst.textContent='Die Datei ist zu groß für eine Prüfungsreif-Sicherung.'; return; }
    const r=new FileReader();
    r.onload=()=>{ try{ picked=parseBackup(r.result);
        const when=picked.created && !isNaN(Date.parse(picked.created)) ? ` vom ${new Date(picked.created).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})}` : '';
        info.textContent=`Sicherung${when}: Lernstand für ${picked.n} ${picked.n===1?'Begriff':'Begriffe'}.${Object.keys(S.cards).length?' Dein jetziger Lernstand in diesem Browser wird dabei ersetzt.':''}`;
        box.hidden=false; go.focus();
      }catch(err){ fst.textContent=err.message; } };
    r.onerror=()=>{ fst.textContent='Die Datei ließ sich nicht lesen.'; };
    r.readAsText(f);
  });
  go.addEventListener('click',()=>{
    if(!picked) return;
    try{ const n=importCode(picked.code); box.hidden=true; picked=null; fst.textContent=`Wiederhergestellt: Lernstand für ${n} ${n===1?'Begriff':'Begriffe'} übernommen.`; endSessionsAfterReset('Lernstand wiederhergestellt'); }
    catch(err){ fst.textContent=err.message; }
  });
  let armed=false;
  $('#impBtn',el).addEventListener('click',e=>{
    const v=$('#impIn',el).value;
    if(!v.trim()){ st.textContent='Füge zuerst einen Code ein.'; return; }
    if(Object.keys(S.cards).length && !armed){ armed=true; e.currentTarget.textContent='Aktuellen Stand überschreiben?'; e.currentTarget.classList.add('danger'); st.textContent='Der Import ersetzt deinen jetzigen Lernstand (und „Mein Einstieg“, falls im Code enthalten). Zum Bestätigen nochmal tippen.'; return; }
    try{ const n=importCode(v); st.textContent=`Import erfolgreich: Lernstand für ${n} ${n===1?'Begriff':'Begriffe'} übernommen.`; endSessionsAfterReset('Fortschritt importiert'); }
    catch(err){ st.textContent=err.message; }
    armed=false; e.currentTarget.textContent='Fortschritt importieren'; e.currentTarget.classList.remove('danger');
  });
  return el;
});
