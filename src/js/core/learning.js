'use strict';
/* ================= LERNSTAND ================= */
function rec(id){ return S.cards[id]; }
function level(id){ const r=rec(id); if(!r || !r.b) return 'neu'; return r.b>=3 ? 'sicher' : 'lernend'; }
const LEVEL_LABEL = {neu:'neu', lernend:'lernend', sicher:'sicher'};
/* Bewertung 1 = nicht gewusst, 2 = unsicher, 3 = gewusst, 4 = sofort sicher (Leitner, 5 Boxen),
   'mark' = in Lernen als bekannt markiert, ohne Abfrage: höchstens Stufe 2 (lernend), Abfrage in 3 Tagen.
   „Sofort sicher“ bei einem neuen Begriff führt ebenfalls nur auf Stufe 2: sicher wird ein Begriff erst durch
   wiederholtes Abrufen, nicht durch eine einzige Selbsteinschätzung. */
const INTERVALS = [0,1,3,7,14,30];
function rate(id, grade, opts={}){
  const d = today();
  const r = S.cards[id] || {b:0, due:d, seen:0, ok:0, ng:0, last:null};
  /* Tag des ersten echten Lernens (für das Tagesziel). Markieren im Lernen-Bereich zählt nicht;
     ältere Karten ohne „first“ gelten als früher gelernt, nicht als heute neu. */
  if(r.first==null && opts.count!==false) r.first = !r.b ? d : (r.last!=null && r.last<d ? r.last : d-1);
  const wasSure = r.b>=3, b0 = r.b;
  /* Höchstens ein Aufstieg pro Karte und Tag: Wiederholen am selben Tag zählt, schiebt die Stufe aber nicht weiter
     (sonst wird „Kenne ich“ → „Sofort sicher“ → „Gewusst“ in zwei Minuten zu Stufe 5) */
  const climbedToday = r.upAt===d;
  r.seen++; r.last = d; r.u = Date.now();
  if(grade===1){ r.b = 1; r.due = d; r.ng++; }
  else if(grade===2){ r.b = Math.max(1, r.b); r.due = d + 1; r.ng++; }
  else if(grade===3 && !climbedToday){ r.b = Math.min(5, Math.max(1, r.b) + 1); r.due = d + INTERVALS[r.b]; r.ok++; }
  else if(grade==='hold'){ r.due = d + 1; }   /* Prüfer-Nachfrage nicht gewusst/abgebrochen: kein Aufstieg, keine Abwertung, morgen wieder */
  else if(climbedToday){ if(grade!=='mark'){ r.ok++; r.due=Math.max(r.due, d+1); } }   /* heute schon aufgestiegen: Stufe und Termin bleiben */
  else if(grade==='mark'){ r.b = Math.max(2, r.b); r.due = examCap(id, d + INTERVALS[r.b], null); }   /* kurz vor der Prüfung: Abfrage noch davor */
  else { r.b = r.b ? Math.min(5, r.b + 2) : 2; r.due = d + INTERVALS[r.b]; r.ok++; }
  if(r.b > b0) r.upAt = d;
  if(!wasSure && r.b>=3) r.sureAt = d;   /* heute sicher geworden (Fortschritt „+n heute sicher“) */
  S.cards[id] = r;
  /* Lerntage und Lernserie zählen nur echtes Abrufen (Üben, Prüfung), nicht das Markieren in Lernen */
  if(opts.count!==false){ S.days[d] = (S.days[d]||0) + 1; pendingDays[d] = (pendingDays[d]||0) + 1; }
  save();
}
/* Wiederholung vor der Prüfung: Ein Kernthema (oder „Aktuelle Lage“), dessen nächste Wiederholung erst am oder nach dem
   Prüfungstag läge, wird stattdessen in den letzten EXAM_WINDOW Tagen davor fällig – verteilt per ID, damit sich nichts staut.
   Wer im Fenster schon wiederholt hat, wird nicht erneut vorgezogen. Gerechnet wird beim Lesen: Das gespeicherte „due“
   bleibt unverändert (kein Migrationsbedarf, passt sich bei Terminänderung von selbst an). */
const EXAM_WINDOW = 4;
function examCap(id, due, last){
  const t=BY_ID[id], left=daysUntilExam();
  if(left===null || left<=0 || !t || !isFocusTerm(t)) return due;
  const d=today(), ex=d+left;
  if(due<ex || (last!=null && last>=ex-EXAM_WINDOW)) return due;
  let hs=0; for(const ch of id) hs=(hs*31+ch.charCodeAt(0))|0;
  return Math.max(d, ex-1-(Math.abs(hs)%EXAM_WINDOW));
}
/* Wirksame Fälligkeit – alle Leser nutzen diese Funktion statt r.due */
function effDue(id){ const r=rec(id); return r ? examCap(id, r.due, r.last) : null; }
/* "heute", "morgen", "in 7 Tagen" für die nächste Fälligkeit */
function nextDueLabel(id){ const r=rec(id); if(!r) return ''; const n=effDue(id)-today(); return n<=0?'heute':n===1?'morgen':`in ${n} Tagen`; }
/* Lernstand einer Karte löschen (nur über ausdrücklichen, bestätigten Befehl) */
function resetCard(id){ delete S.cards[id]; S.del[id]=Date.now(); save(); }
/* Gesamten Lernstand löschen */
function resetAllProgress(){ S.cards={}; S.days={}; S.exams=[]; S.del={}; S.resetAt=Date.now(); pendingDays={}; save(); }
