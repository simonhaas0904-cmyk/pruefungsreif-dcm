/* ui/atlas.js – Ideen-Team 2 (Version 2.0) */
'use strict';
/* ================= VISUALISIERUNG: THEMEN-ATLAS & BEGRIFFSNACHBARSCHAFT =================
   atlasHTML() / atlasBind(root) – Fortschritt: ein Feld je Begriff, gruppiert nach Themengebiet (CAT_ORDER).
     Füllung = Stufe (neu / lernend / sicher), Punkt = Kernthema. Klick auf ein Feld öffnet den Begriff im Lernen,
     Klick auf den Gebietsnamen startet eine Übungsrunde (wie die frühere Balkenliste).
     Tastatur: ein Tab-Stopp für das ganze Mosaik, Pfeiltasten/Pos1/Ende wandern, Enter öffnet.
   nbMapHTML(t) – Lernen: der Begriff in der Mitte, verwandte Begriffe (REL, max. 8) links und rechts im Bogen.
     Knoten sind Buttons (Tab-Reihenfolge links oben → rechts unten), Punktfarbe = Stufe. Ohne Nachbarn: nichts. */

const ATLAS_LV_ORDER = {sicher:0, lernend:1, neu:2};

function atlasHTML(){
  const areas = CAT_ORDER.map(c=>{
    const list = TERMS.filter(t=>t.c===c).slice().sort((a,b)=>
      ATLAS_LV_ORDER[level(a.id)]-ATLAS_LV_ORDER[level(b.id)] || a.t.localeCompare(b.t,'de',{sensitivity:'base'}));
    const sure = list.filter(t=>level(t.id)==='sicher').length;
    const cells = list.map(t=>{
      const lv = level(t.id);
      return `<button type="button" class="atl-c lv-${lv}${t.f?' kern':''}" data-id="${t.id}" tabindex="-1" aria-label="${esc(t.t)}: ${LEVEL_LABEL[lv]}${t.f?', Kernthema':''}. Im Lernen öffnen"></button>`;
    }).join('');
    return `<div class="atl-area" role="group" aria-labelledby="atl-h-${c}">
      <button type="button" class="atl-head" id="atl-h-${c}" data-cat="${c}" aria-label="${esc(CATS[c])}: ${sure} von ${list.length} sicher. Gebiet üben">
        <span class="atl-name">${esc(CATS[c])}</span><span class="atl-val">${sure}/${list.length} sicher</span><span class="atl-go" aria-hidden="true">›</span></button>
      <div class="atl-cells">${cells}</div></div>`;
  }).join('');
  return `<section class="wcard c-12 pr-atlas" aria-labelledby="prAtlasH">
    <div class="wcard-head"><h2 id="prAtlasH">Themen-Atlas</h2>
      <p class="fine atl-legend" aria-hidden="true"><span><i class="atl-sw lv-sicher"></i>sicher</span><span><i class="atl-sw lv-lernend"></i>lernend</span><span><i class="atl-sw lv-neu"></i>neu</span><span><i class="atl-sw lv-neu kern"></i>Kernthema</span></p></div>
    <p class="sr-only atl-sr">Jedes Feld ist ein Begriff, sortiert nach Gebiet und darin nach Lernstand. Mit den Pfeiltasten wechselst du das Feld, Enter öffnet den Begriff.</p>
    <div class="atl-grid">${areas}</div>
    <div class="atl-tip" aria-hidden="true" hidden></div>
    <p class="fine pr-foot">Ein Feld öffnet den Begriff im Lernen, ein Gebietsname startet eine Übungsrunde.</p>
  </section>`;
}

function atlasBind(root){
  const box = root.querySelector('.pr-atlas'); if(!box) return;
  const cells = [...box.querySelectorAll('.atl-c')], tip = box.querySelector('.atl-tip');
  if(cells.length) cells[0].tabIndex = 0;
  box.querySelectorAll('.atl-head').forEach(b=>b.addEventListener('click',()=>{ Practice.cfg.src='cat'; Practice.cfg.cat=b.dataset.cat; go('ueben'); Practice.start(); }));
  const open = c=>go('lernen',{focusId:c.dataset.id, focus:false});
  /* Hinweisfeld über dem Feld: Begriff · Stufe · Kernthema */
  const show = c=>{
    const t = BY_ID[c.dataset.id]; if(!t || !tip) return;
    const lv = level(t.id);
    tip.innerHTML = `<b>${termHTML(t)}</b><span>${LEVEL_LABEL[lv]}${t.f?' · Kernthema':''}</span>`;
    tip.hidden = false;
    const br = box.getBoundingClientRect(), cr = c.getBoundingClientRect(), tw = tip.offsetWidth;
    const x = Math.max(8, Math.min(br.width-tw-8, cr.left-br.left+cr.width/2-tw/2));
    tip.style.left = x+'px'; tip.style.top = (cr.top-br.top-tip.offsetHeight-6)+'px';
  };
  const hide = ()=>{ if(tip) tip.hidden = true; };
  const grid = box.querySelector('.atl-grid');
  grid.addEventListener('click', e=>{ const c=e.target.closest('.atl-c'); if(c) open(c); });
  grid.addEventListener('pointerover', e=>{ const c=e.target.closest('.atl-c'); if(c && e.pointerType!=='touch') show(c); });
  grid.addEventListener('pointerleave', hide);
  grid.addEventListener('focusin', e=>{ const c=e.target.closest('.atl-c'); if(c) show(c); else hide(); });
  grid.addEventListener('focusout', e=>{ if(!grid.contains(e.relatedTarget)) hide(); });
  /* Roving Tabindex: ←/→ Nachbarfeld, ↑/↓ Feld darüber/darunter (nach Lage auf dem Bildschirm), Pos1/Ende */
  grid.addEventListener('keydown', e=>{
    const c = e.target.closest('.atl-c'); if(!c) return;
    const i = cells.indexOf(c); let n = null;
    if(e.key==='ArrowRight') n = cells[i+1];
    else if(e.key==='ArrowLeft') n = cells[i-1];
    else if(e.key==='Home') n = cells[0];
    else if(e.key==='End') n = cells[cells.length-1];
    else if(e.key==='ArrowDown' || e.key==='ArrowUp'){
      const down = e.key==='ArrowDown', r = c.getBoundingClientRect(), cx = r.left+r.width/2;
      const rects = cells.map(x=>x.getBoundingClientRect());
      const rowTops = rects.map(x=>x.top).filter(y=>down ? y>r.top+2 : y<r.top-2);
      if(rowTops.length){
        const target = down ? Math.min(...rowTops) : Math.max(...rowTops);
        let best = null, bd = Infinity;
        rects.forEach((x,k)=>{ if(Math.abs(x.top-target)>2) return; const d=Math.abs(x.left+x.width/2-cx); if(d<bd){ bd=d; best=cells[k]; } });
        n = best;
      }
    } else return;
    e.preventDefault();
    if(!n) return;
    c.tabIndex = -1; n.tabIndex = 0; n.focus();
  });
}

/* ---------- Begriffsnachbarschaft (Lernen) ---------- */
const NB_MAX = 8, NB_ROW = 54;
function nbMapHTML(t){
  const all = [...(REL[t.id]||[])].map(id=>BY_ID[id]).filter(Boolean);
  if(!all.length) return '';
  /* Kernthemen zuerst, dann alphabetisch; höchstens 8 */
  const list = all.slice().sort((a,b)=>(b.f?1:0)-(a.f?1:0) || a.t.localeCompare(b.t,'de',{sensitivity:'base'})).slice(0,NB_MAX);
  const L = list.filter((_,i)=>i%2===0), R = list.filter((_,i)=>i%2===1);
  const rows = Math.max(L.length, R.length), H = Math.max(2,rows)*NB_ROW, cy = H/2;
  /* Bogen: mittlere Knoten weiter außen, obere/untere näher an der Mitte */
  const place = (arr, side)=>arr.map((n,i)=>{
    const y = arr.length===1 ? cy : cy + (i-(arr.length-1)/2)*NB_ROW;
    const rel = H>NB_ROW ? Math.abs(y-cy)/(H/2) : 0;
    const dx = 7 + 6*(1-rel*rel);
    return {n, y, x: side==='l' ? 50-dx : 50+dx, side};
  });
  const nodes = [...place(L,'l'), ...place(R,'r')];
  const lines = nodes.map(p=>`<line x1="50" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" vector-effect="non-scaling-stroke"/>`).join('');
  const btns = nodes.map(p=>{
    const lv = level(p.n.id);
    return `<button type="button" class="nb-node nb-${p.side} lv-${lv}${p.n.f?' kern':''}" data-nb="${p.n.id}" style="--nx:${p.x.toFixed(1)};--ny:${p.y.toFixed(1)}px" aria-label="${esc(p.n.t)}: ${LEVEL_LABEL[lv]}${p.n.f?', Kernthema':''}. Begriff öffnen"><i aria-hidden="true"></i><span>${termHTML(p.n)}</span></button>`;
  }).join('');
  const more = all.length>list.length ? `<span>${list.length} von ${all.length} gezeigt</span>` : '';
  return `<div class="ans-sec nb${all.length<=list.length?' nb-all':''}" role="group" aria-labelledby="nbH-${t.id}">
    <span class="eyebrow" id="nbH-${t.id}">Begriffsnachbarschaft</span>
    <div class="nb-map" style="height:${H}px">
      <svg class="nb-lines" viewBox="0 0 100 ${H}" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
      <span class="nb-center" style="--ny:${cy}px" aria-hidden="true"></span>
      ${btns}
    </div>
    <p class="fine nb-legend" aria-hidden="true"><span><i class="nb-dot lv-sicher"></i>sicher</span><span><i class="nb-dot lv-lernend"></i>lernend</span><span><i class="nb-dot lv-neu"></i>neu</span><span><b>fett</b> = Kernthema</span>${more}</p>
  </div>`;
}
document.addEventListener('click', e=>{
  const b = e.target.closest('.nb-node[data-nb]'); if(!b) return;
  e.preventDefault(); go('lernen',{focusId:b.dataset.nb, focus:false});
});
