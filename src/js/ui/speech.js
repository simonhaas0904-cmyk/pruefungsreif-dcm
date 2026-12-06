'use strict';
/* ================= HÖRMODUS (L4): VORLESEN =================
   Nur Ausgabe über die eingebaute speechSynthesis des Browsers – kostenlos, offline, nichts wird aufgenommen.
   Ohne deutsche Stimme gibt es den Modus nicht (speechOK). Stimme, Tempo und Denkpause stehen in S.settings.speech. */
const SPEECH_RATES = [[.85,'Ruhig'],[1,'Normal'],[1.15,'Zügig']];
const SPEECH_PAUSES = [10,20,30];
function speechVoices(){ try{ return window.speechSynthesis ? speechSynthesis.getVoices().filter(v=>/^de([-_]|$)/i.test(v.lang)) : []; }catch(e){ return []; } }
function speechOK(){ return speechVoices().length>0; }
/* Stimmen laden manche Browser verzögert: einmal nachmelden, damit Üben den Schalter nachträglich zeigt.
   Nur wenn gerade die Üben-Auswahl offen ist und der Schalter dort fehlt bzw. wegfallen muss – eine laufende
   Abgrenzen- oder Fall-Runde (Practice.queue ist dabei leer) würde sonst zurück auf die Auswahl geworfen. */
if(window.speechSynthesis && speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged',()=>{
  if(typeof current==='undefined' || !current || current.id!=='ueben' || Practice.queue.length) return;
  const setup=document.querySelector('#view-ueben .p-setup'); if(!setup) return;
  if(!!setup.querySelector('#pListen')!==speechOK()) Practice.render();
});
function speechPrefs(){
  const s=(S.settings.speech && typeof S.settings.speech==='object') ? S.settings.speech : {};
  return {voice: typeof s.voice==='string' ? s.voice : '', rate: SPEECH_RATES.some(r=>r[0]===s.rate) ? s.rate : 1, pause: SPEECH_PAUSES.includes(s.pause) ? s.pause : 20};
}
function setSpeechPref(k, v){ S.settings.speech=Object.assign(speechPrefs(), {[k]:v}); save(); }
/* Text zum Vorlesen: Abkürzungen ausschreiben (sonst buchstabiert die Stimme „GuV“), Klammerzusätze der Langform weglassen,
   Zeichen glätten, die als Satzzeichen vorgelesen würden */
function speechText(text){
  return String(text||'')
    .replace(ABBR_RE, m=>ABBR[m].replace(/\s*\(.*\)\s*$/,''))
    .replace(/\s*[→⇒]\s*/g,', daraus folgt ').replace(/\s*[–—]\s*/g,', ').replace(/\s*\/\s*/g,' oder ')
    .replace(/§§?\s*/g,'Paragraf ').replace(/\s+/g,' ').trim();
}
let speechQ=0;
/* Liest vor; das Versprechen erfüllt sich am Ende (oder sofort bei Fehler/Abbruch – Abbruch liefert false) */
function speak(text){
  const ticket=++speechQ;
  return new Promise(res=>{
    if(!window.speechSynthesis){ res(false); return; }
    try{
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(speechText(text)), p=speechPrefs(), vs=speechVoices();
      u.lang='de-DE'; u.rate=p.rate;
      const v=vs.find(x=>x.voiceURI===p.voice) || vs.find(x=>/de-DE/i.test(x.lang)) || vs[0]; if(v) u.voice=v;
      let done=false; const fin=ok=>{ if(done) return; done=true; res(ok && ticket===speechQ); };
      u.onend=()=>fin(true); u.onerror=()=>fin(false);
      speechSynthesis.speak(u);
    }catch(e){ res(false); }
  });
}
function speechStop(){ speechQ++; try{ if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){} }
SETTINGS_EXT.push(()=>{
  if(!window.speechSynthesis) return null;
  const p=speechPrefs(), vs=speechVoices();
  const el=setRow({label:'Hörmodus', labelId:'spLbl', hint: vs.length ? 'Vorlesen in Üben: Stimme, Tempo und Denkpause. Nichts wird aufgenommen.' : 'Auf diesem Gerät ist keine deutsche Stimme verfügbar – der Hörmodus ist deshalb ausgeblendet.',
    ctl: vs.length ? `<div class="sp-set">
      <select id="spVoice" aria-label="Stimme">${vs.map(v=>`<option value="${esc(v.voiceURI)}" ${v.voiceURI===p.voice?'selected':''}>${esc(v.name)}</option>`).join('')}</select>
      <div class="seg" role="group" aria-label="Tempo">${SPEECH_RATES.map(([r,l])=>`<button type="button" data-rate="${r}" aria-pressed="${p.rate===r}">${l}</button>`).join('')}</div>
      <div class="seg" role="group" aria-label="Denkpause">${SPEECH_PAUSES.map(s=>`<button type="button" data-pause="${s}" aria-pressed="${p.pause===s}">${s} s</button>`).join('')}</div>
      <button class="btn text" type="button" id="spTry">Probe hören</button></div>` : ''});
  if(!vs.length) return el;
  $('#spVoice',el).addEventListener('change',e=>setSpeechPref('voice',e.target.value));
  el.querySelectorAll('[data-rate]').forEach(b=>b.addEventListener('click',()=>{ setSpeechPref('rate',+b.dataset.rate); el.querySelectorAll('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',x===b)); }));
  el.querySelectorAll('[data-pause]').forEach(b=>b.addEventListener('click',()=>{ setSpeechPref('pause',+b.dataset.pause); el.querySelectorAll('[data-pause]').forEach(x=>x.setAttribute('aria-pressed',x===b)); }));
  $('#spTry',el).addEventListener('click',()=>speak('Erkläre: Gewinn- und Verlustrechnung. Die GuV stellt Erträge und Aufwendungen gegenüber.'));
  return el;
});
