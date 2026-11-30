// Frischecheck (Go-Live G3): listet alle Karten mit zeitabhängigen Angaben – Jahreszahlen ab 2020, Prozentsätze,
// Euro-Beträge, Fristen/Stichtage, „aktuell/derzeit“ – damit sie vor der einmaligen Weitergabe geprüft werden können.
// Praxisbeispiele (x) sind erfunden und werden nur bei Jahreszahlen/Rechtsbezug berücksichtigt.
// Aufruf: node scripts/frischecheck.mjs [--md]   (--md schreibt docs/ideen-team-3/frischecheck-roh.md)
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(ROOT, 'src/content/terms');
const ctx = vm.createContext({});
vm.runInContext(readFileSync(join(dir, '_init.js'), 'utf8') + ';globalThis.TERMS=TERMS;', ctx);
for (const f of readdirSync(dir).filter(f => f.endsWith('.js') && f !== '_init.js')) vm.runInContext(readFileSync(join(dir, f), 'utf8'), ctx);

const RX = {
  jahr: /\b20[2-3]\d\b/,
  prozent: /\d[\d,.]*\s?%/,
  euro: /\d[\d.,]*\s?(€|Euro|Mio\.|Mrd\.)/,
  frist: /\b(Frist|Stichtag|ab dem|bis zum|seit dem|gilt ab|in Kraft|Umsetzungsfrist)\b/i,
  aktuell: /\b(aktuell|derzeit|zurzeit|momentan|neu(e|er|es)? (Gesetz|Regel|Pflicht))\b/i,
};
/* Alle Textstellen einer Karte mit Feldpfad */
function texts(t){
  const out=[]; const add=(path,s)=>{ if(typeof s==='string') out.push([path,s]); };
  ['t','k','d','x','tip','w'].forEach(k=>add(k,t[k]));
  (t.kp||[]).forEach((s,i)=>add(`kp[${i}]`,s));
  (t.n||[]).forEach((q,i)=>{ add(`n[${i}].F`,q[0]); add(`n[${i}].A`,q[1]); });
  if(t.p){ add('p.a',t.p.a); (t.p.n||[]).forEach((q,i)=>{ add(`p.n[${i}].F`,q[0]); add(`p.n[${i}].A`,q[1]); if(q[2]) { add(`p.n[${i}].V`,q[2][0][0]); add(`p.n[${i}].VA`,q[2][0][1]); } }); }
  return out;
}
/* Satz um eine Fundstelle */
const sentences = s => s.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„])/);
export function scan(){
  const res=[];
  for(const t of ctx.TERMS){
    const hits=[];
    for(const [path,s] of texts(t)){
      for(const sen of sentences(s)){
        const kinds=Object.keys(RX).filter(k=>RX[k].test(sen));
        if(!kinds.length) continue;
        if(path==='x' && !kinds.includes('jahr')) continue;          /* erfundene Beispielrechnungen */
        if(kinds.length===1 && kinds[0]==='prozent' && !/(Satz|Quote|Rate|Steuer|Beitrag|Zins|Inflation|Anteil|Grenze|Mindest|Höchst|Pflicht|Gesetz|Umsatz)/i.test(sen)) continue;  /* Rechenbeispiele/Faustregeln */
        hits.push({path, kinds, sen});
      }
    }
    if(hits.length) res.push({t, hits});
  }
  return res;
}
const res=scan();
if(process.argv.includes('--md')){
  const lines=[`# Frischecheck – Rohliste (automatisch, ${new Date().toISOString().slice(0,10)})`,'',`${res.length} Karten mit zeitabhängigen Angaben. Erzeugt von \`node scripts/frischecheck.mjs --md\`.`,''];
  for(const {t,hits} of res){ lines.push(`## ${t.t} (\`${t.id}\`, ${t.c}${t.f?', Kernthema':''})`); if(t.w) lines.push(`> w: ${t.w}`); hits.forEach(h=>lines.push(`- **${h.path}** [${h.kinds.join(', ')}] ${h.sen}`)); lines.push(''); }
  mkdirSync(join(ROOT,'docs/ideen-team-3'), {recursive:true}); writeFileSync(join(ROOT,'docs/ideen-team-3/frischecheck-roh.md'), lines.join('\n'));
}
const byKind={}; res.forEach(r=>r.hits.forEach(h=>h.kinds.forEach(k=>byKind[k]=(byKind[k]||0)+1)));
console.log(`${res.length} Karten, ${res.reduce((a,r)=>a+r.hits.length,0)} Fundstellen`, byKind);
