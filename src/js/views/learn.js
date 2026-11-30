'use strict';
/* ================= LERNEN (Karteikasten / Nachschlagewerk) =================
   Zwei Darstellungen mit gleicher Logik:
   – ab 1024 px Master-Detail (links Suche, Filter, Begriffsliste; rechts der gewählte Begriff),
     ↑/↓ wechseln den Begriff, Enter springt in die Antwort.
   – darunter (iPad hochkant) die Aufklapp-Liste.
   Umgeschaltet wird per matchMedia (Klasse .is-md am Layout). */
const Learn = {
  q:'', cats:new Set(CAT_ORDER), classics:false, open:false, order:null, built:false,
  md:false, sel:null, mq:null,
  render(opts={}){
    const v = this.view.el;
    if(!this.built){
      v.innerHTML = `
        <div class="view-head"><div><h1 class="view-title" id="title-lernen">Lernen</h1>
        <p class="view-lead">Alle Begriffe zum Nachschlagen, je Themengebiet alphabetisch. Mit „Kenne ich“ merkst du Bekanntes vor – die App fragt es in ein paar Tagen ab.</p></div>
        <div class="page-actions"><button class="btn" type="button" id="fGlossary" aria-haspopup="dialog">Abkürzungen</button></div></div>
        <div class="learn-layout" id="learnLayout">
          <div class="learn-master">
            <div class="learn-controls">
              <div class="search-row">${ico('search')}<input type="search" id="learnSearch" placeholder="Begriff oder Stichwort suchen" autocomplete="off" aria-label="Begriffe durchsuchen"></div>
              <select id="learnCat" class="learn-cat" aria-label="Themengebiet"></select>
              <div class="chip-scroll" id="learnChips" role="group" aria-label="Themengebiete"></div>
              <div class="chip-scroll filter-row" role="group" aria-label="Filter und Ansicht">
                <button class="chip" type="button" id="fClassics" aria-pressed="false">Kernthemen</button>
                <button class="chip" type="button" id="fOpen" aria-pressed="false">Noch nicht sicher</button>
                <span class="chip-sep" aria-hidden="true"></span>
                <button class="chip ghost" type="button" id="fShuffle" aria-pressed="false">Mischen</button>
                <button class="chip ghost" type="button" id="fExpand" aria-pressed="false">Alle aufklappen</button>
              </div>
            </div>
            <p class="fine kern-hint" id="kernHint" hidden><b>Kernthemen</b> sind besonders prüfungsrelevante Begriffe, ${KERN_QUELLE}.</p>
            <div class="learn-meta">
              <p class="result-line" id="learnCount" aria-live="polite"></p>
              <p class="fine lvl-legend"><span class="lvl lernend">lernend</span><span class="lvl sicher">sicher</span><span>ohne Zeichen = neu</span>${helpTip('Stufen')}</p>
            </div>
            <div id="learnList"></div>
          </div>
          <section class="learn-detail" id="learnDetail" aria-label="Ausgewählter Begriff" hidden></section>
        </div>`;
      this.buildChips();
      let deb=null;
      $('#learnSearch',v).addEventListener('input', e=>{ clearTimeout(deb); deb=setTimeout(()=>{ this.q=e.target.value.replace(/ /g,' ').trim().toLowerCase(); this.draw(); },120); });
      $('#learnCat',v).addEventListener('change', e=>{
        const val=e.target.value; if(val==='multi') return;
        this.cats = val==='all' ? new Set(CAT_ORDER) : new Set([val]);
        this.buildChips(); this.draw();
      });
      $('#fClassics',v).addEventListener('click', e=>{ this.classics=!this.classics; e.currentTarget.setAttribute('aria-pressed',this.classics); $('#kernHint',v).hidden=!this.classics; this.draw(); this.measure(); });
      $('#fGlossary',v).addEventListener('click', ()=>openGlossary());
      $('#fOpen',v).addEventListener('click', e=>{ this.open=!this.open; e.currentTarget.setAttribute('aria-pressed',this.open); this.draw(); });
      $('#fShuffle',v).addEventListener('click', e=>{ const on=!this.order; this.order = on ? shuffle(TERMS.map((_,i)=>i)) : null; e.currentTarget.setAttribute('aria-pressed',on); this.draw(); toast(on?'Reihenfolge gemischt':'Wieder nach Gebiet sortiert'); });
      $('#fExpand',v).addEventListener('click', e=>{
        const on = e.currentTarget.getAttribute('aria-pressed')!=='true';
        e.currentTarget.setAttribute('aria-pressed',on); e.currentTarget.textContent = on ? 'Alle zuklappen' : 'Alle aufklappen';
        v.querySelectorAll('#learnList details').forEach(d=>d.open=on);
      });
      /* Kenne ich / Nochmal üben / Zurücksetzen – in der Aufklapp-Liste und in der Detailansicht */
      $('#learnLayout',v).addEventListener('click', e=>{
        const rs = e.target.closest('.card-reset');
        if(rs){ e.preventDefault(); this.resetOne(rs); return; }
        const b = e.target.closest('.check-btn'); if(!b) return;
        e.preventDefault();
        const id=b.dataset.id, r=rec(id);
        /* Beide Buttons sind idempotent: ein zweiter Tipp ändert nichts und löscht nichts */
        if(b.dataset.status==='known'){
          if(r && r.b>=2){ toast(level(id)==='sicher'?'Schon sicher':'Schon markiert · wird bald abgefragt'); return; }
          rate(id,'mark',{count:false}); toast(`Gemerkt · wir fragen ihn ${nextDueLabel(id)} ab`);
        } else {
          if(r && r.b===1 && effDue(id)<=today()){ toast('Steht schon auf „Nochmal üben“'); return; }
          rate(id,1,{count:false}); toast('Kommt beim nächsten Üben dran');
        }
        this.refreshCard(id);
        const again=this.bodyRoot(id)?.querySelector(`.check-btn.${b.dataset.status==='known'?'known':'review'}`); if(again) again.focus();
      });
      /* Master-Detail: Auswahl per Klick, ↑/↓/Pos1/Ende wechseln, Enter springt zur Antwort */
      $('#learnList',v).addEventListener('click', e=>{
        const row=e.target.closest('.lrow'); if(!row) return;
        this.select(row.dataset.id);
      });
      $('#learnList',v).addEventListener('keydown', e=>{
        const row=e.target.closest('.lrow'); if(!row) return;
        if(e.key==='Enter'){ e.preventDefault(); this.select(row.dataset.id); const t=$('#learnDetailTitle',v); if(t) t.focus(); return; }
        const rows=[...v.querySelectorAll('#learnList .lrow')], i=rows.indexOf(row);
        const map={ArrowDown:i+1, ArrowUp:i-1, Home:0, End:rows.length-1, PageDown:i+10, PageUp:i-10};
        if(!(e.key in map)) return;
        e.preventDefault();
        const n=rows[Math.max(0,Math.min(rows.length-1,map[e.key]))]; if(!n || n===row) return;
        this.select(n.dataset.id,{focus:true});
      });
      this.mq = window.matchMedia('(min-width:1024px)');
      this.md = this.mq.matches;
      const onMq = ()=>{ if(this.md===this.mq.matches) return; this.md=this.mq.matches; this.draw(); this.measure(); };
      if(this.mq.addEventListener) this.mq.addEventListener('change', onMq); else this.mq.addListener(onMq);
      let rz=null; window.addEventListener('resize', ()=>{ cancelAnimationFrame(rz); rz=requestAnimationFrame(()=>this.measure()); });
      this.built = true;
    }
    this.draw();
    this.measure();
    if(opts.focusId) this.reveal(opts.focusId);
  },
  /* Höhe der Master-Detail-Fläche: Fenster minus Seitenkopf, damit Liste und Antwort eigene Scrollflächen haben */
  measure(){
    const lay=$('#learnLayout',this.view.el); if(!lay) return;
    if(!this.md || this.view.el.hidden){ lay.style.removeProperty('--learn-top'); return; }
    lay.style.setProperty('--learn-top', Math.round(lay.getBoundingClientRect().top + window.scrollY)+'px');
  },
  buildChips(){
    const row = $('#learnChips', this.view.el); row.innerHTML='';
    const all = this.cats.size===CAT_ORDER.length;
    const allChip = h(`<button class="chip" type="button" aria-pressed="${all}">Alle <span class="muted">${TERMS.length}</span></button>`);
    allChip.addEventListener('click', ()=>{ this.cats=new Set(CAT_ORDER); this.buildChips(); this.draw(); });
    row.appendChild(allChip);
    CAT_ORDER.forEach(cat=>{
      const n = TERMS.filter(t=>t.c===cat).length;
      const on = !all && this.cats.has(cat);
      const c = h(`<button class="chip" type="button" aria-pressed="${on}">${esc(CATS[cat])} <span class="muted">${n}</span></button>`);
      c.addEventListener('click', ()=>{
        if(all){ this.cats = new Set([cat]); }
        else if(this.cats.has(cat)){ this.cats.delete(cat); if(!this.cats.size) this.cats = new Set(CAT_ORDER); }
        else this.cats.add(cat);
        this.buildChips(); this.draw();
      });
      row.appendChild(c);
    });
    /* Auswahlliste für die Master-Spalte – spiegelt dieselbe Gebietswahl */
    const sel = $('#learnCat', this.view.el);
    const multi = !all && this.cats.size>1;
    sel.innerHTML = `<option value="all">Alle Themengebiete (${TERMS.length})</option>`
      + (multi ? `<option value="multi">${this.cats.size} Themengebiete gewählt</option>` : '')
      + CAT_ORDER.map(cat=>`<option value="${cat}">${esc(CATS[cat])} (${TERMS.filter(t=>t.c===cat).length})</option>`).join('');
    sel.value = all ? 'all' : multi ? 'multi' : [...this.cats][0];
  },
  match(t){
    if(!this.cats.has(t.c)) return false;
    if(this.classics && !t.f) return false;
    if(this.open && level(t.id)==='sicher') return false;
    if(!this.q) return true;
    /* Register-Suche (ui/knowledge.js): Umlaute tolerant, Abkürzungen, Kernpunkte und Prüfungsfassung, Rang + „Treffer in …“ */
    if(this._Q){ const hit=knMatch(t,this._Q); if(hit) this.hits[t.id]=hit; return !!hit; }
    const hay = (t.t+' '+t.d+' '+(t.x||'')+' '+(t.tip||'')+' '+(t.n?t.n.map(n=>n.join(' ')).join(' '):'')).replace(/ /g,' ').toLowerCase();
    return this.q.split(/\s+/).every(w=>hay.includes(w));
  },
  lvlHTML(t){
    const lv = level(t.id);
    return lv!=='neu' ? `<span class="lvl ${lv}" title="${LEVEL_LABEL[lv]}"><span class="lvl-t">${LEVEL_LABEL[lv]}</span></span>` : '';
  },
  summaryHTML(t){
    return `${CHEV}<span class="term">${termHTML(t)}</span>${this.lvlHTML(t)}<span class="callno" aria-hidden="true">${CALL_NO[t.id]}</span>${this.hitHTML(t)}`;
  },
  rowHTML(t){
    return `<span class="term">${termHTML(t)}</span>${this.lvlHTML(t)}<span class="callno" aria-hidden="true">${CALL_NO[t.id]}</span>${this.hitHTML(t)}`;
  },
  /* „Treffer in …“ unter dem Titel, solange gesucht wird */
  hitHTML(t){ return this.q && this.hits && typeof knHitHTML==='function' ? knHitHTML(this.hits[t.id]) : ''; },
  bodyHTML(t){
    const lv = level(t.id), r = rec(t.id);
    return `${answerHTML(t,{links:true})}${nbMapHTML(t)}
      <div class="self-check">
        <button class="check-btn known ${r&&r.b>=2?'on':''}" type="button" data-id="${t.id}" data-status="known" aria-pressed="${!!(r&&r.b>=2)}">${ico('check')}Kenne ich</button>
        <button class="check-btn review ${r&&r.b===1?'on':''}" type="button" data-id="${t.id}" data-status="review" aria-pressed="${!!(r&&r.b===1)}">${ico('redo')}Nochmal üben</button>
      </div>
      ${r && r.b ? `<p class="card-state fine">${lv==='sicher'?'Sicher':'Lernend'} · nächste Wiederholung ${nextDueLabel(t.id)} <button class="link card-reset" type="button" data-id="${t.id}">Lernstand zurücksetzen</button></p>` : ''}`;
  },
  /* Wo stehen „Kenne ich“ & Co. für diesen Begriff? (Detailfläche oder aufgeklappte Karte) */
  bodyRoot(id){
    if(this.md) return this.sel===id ? $('#learnDetail',this.view.el) : null;
    return document.getElementById('card-'+id);
  },
  /* Zurücksetzen einer Karte: zweistufig wie beim großen Reset */
  resetOne(btn){
    if(btn.dataset.armed){ if(Date.now()-(+btn.dataset.armed)<400) return; clearTimeout(this._rsT); const id=btn.dataset.id; resetCard(id); toast('Lernstand des Begriffs zurückgesetzt'); this.refreshCard(id);
      const f=this.bodyRoot(id)?.querySelector('.check-btn.known'); if(f) f.focus(); return; }
    btn.dataset.armed=String(Date.now()); btn.textContent='Wirklich zurücksetzen? Nochmal tippen'; btn.classList.add('armed');
    this._rsT=setTimeout(()=>{ if(document.contains(btn)){ delete btn.dataset.armed; btn.textContent='Lernstand zurücksetzen'; btn.classList.remove('armed'); } },4000);
  },
  refreshAll(){
    if(this.md){ document.querySelectorAll('#learnList .lrow').forEach(r=>this.refreshCard(r.dataset.id)); return; }
    document.querySelectorAll('#learnList details.card').forEach(d=>this.refreshCard(d.id.slice(5)));
  },
  draw(){
    const v=this.view.el, list=$('#learnList',v), lay=$('#learnLayout',v), detail=$('#learnDetail',v);
    const ex=$('#fExpand',v); if(ex){ ex.setAttribute('aria-pressed','false'); ex.textContent='Alle aufklappen'; ex.hidden=this.md; }   /* Liste kommt zugeklappt neu */
    lay.classList.toggle('is-md', this.md);
    detail.hidden = !this.md;
    this._Q = this.q && typeof knQuery==='function' ? knQuery(this.q) : null; this.hits = {};
    const idxs = (this.order || TERMS.map((_,i)=>i)).filter(i=>this.match(TERMS[i]));
    const byCat = {}; idxs.forEach(i=>{ (byCat[TERMS[i].c] ||= []).push(i); });
    const frag = document.createDocumentFragment();
    const shown = [];
    /* Bei aktiver Suche: eine flache Liste nach Rang (Titel beginnt mit › Titel enthält › Kernaussage/Kernpunkte › Rest) */
    const byTitle = (a,b)=>TERMS[a].t.localeCompare(TERMS[b].t,'de',{sensitivity:'base'});
    const groups = this._Q
      ? [['search', idxs.slice().sort((a,b)=>knHitCmp(this.hits[TERMS[a].id], this.hits[TERMS[b].id]) || (TERMS[b].f?1:0)-(TERMS[a].f?1:0) || byTitle(a,b))]]
      : CAT_ORDER.map(cat=>[cat, byCat[cat]]);
    groups.forEach(([cat, arr])=>{
      if(!arr || !arr.length) return;
      /* alphabetisch je Gebiet (TERMS-Reihenfolge selbst bleibt wegen der Katalognummern unverändert) */
      if(!this.order && cat!=='search') arr = arr.slice().sort((a,b)=>(this.classics?(TERMS[b].f||0)-(TERMS[a].f||0):0) || byTitle(a,b));
      frag.appendChild(cat==='search'
        ? h(`<div class="cat-header kn-res-head"><h2 id="lcat-search">Suchergebnis · Titeltreffer zuerst</h2><span class="count">${arr.length}</span></div>`)
        : h(`<div class="cat-header"><span class="dot" style="background:var(--c-${cat})"></span><h2 id="lcat-${cat}">${esc(CATS[cat])}</h2><span class="count">${arr.length}</span></div>`));
      if(this.md){
        const grp=document.createElement('div'); grp.className='lgroup'; grp.setAttribute('role','group'); grp.setAttribute('aria-labelledby','lcat-'+cat);
        arr.forEach(i=>{
          const t=TERMS[i]; shown.push(t.id);
          grp.appendChild(h(`<button type="button" class="lrow" id="row-${t.id}" data-id="${t.id}" tabindex="-1" aria-controls="learnDetail">${this.rowHTML(t)}</button>`));
        });
        frag.appendChild(grp);
      } else arr.forEach(i=>{
        const t=TERMS[i]; shown.push(t.id);
        const d=document.createElement('details'); d.className='card'; d.id='card-'+t.id;
        d.innerHTML = `<summary>${this.summaryHTML(t)}</summary><div class="def"></div>`;
        /* Antwort erst beim Aufklappen rendern (schneller Start) */
        d.addEventListener('toggle', ()=>{ if(d.open && !d.dataset.filled){ $('.def',d).innerHTML=this.bodyHTML(t); d.dataset.filled='1'; } });
        frag.appendChild(d);
      });
    });
    const total = shown.length;
    list.innerHTML='';
    if(!total){
      const sim = this.q && typeof knSimilar==='function' ? knSimilar(this.q) : [];
      list.appendChild(h(`<div class="empty">${ico('drawer')}<b>Keine Begriffe gefunden</b>Passe Suche oder Filter an${this.open && !this.q?' – oder du bist hier schon überall sicher':''}.${sim.length?`<p class="kn-sim">Meintest du: ${sim.map(t=>`<button type="button" class="link" data-sim="${t.id}">${termHTML(t)}</button>`).join(', ')}</p>`:''}<div class="row row-center mt-3"><button class="btn" type="button" id="learnResetFilters">Filter zurücksetzen</button></div></div>`));
      $('#learnResetFilters',list).addEventListener('click',()=>{ this.resetFilters(); $('#learnSearch',v).focus(); });
      list.querySelectorAll('[data-sim]').forEach(b=>b.addEventListener('click',()=>{ this.resetFilters(); this.reveal(b.dataset.sim); }));
    } else list.appendChild(frag);
    $('#learnCount',v).textContent = `${total} von ${TERMS.length} Begriffen`;
    if(this.md){
      /* Auswahl bleibt, solange der Begriff sichtbar ist – sonst der erste Treffer */
      list.scrollTop = 0;
      const keep = shown.includes(this.sel);
      this.select(keep ? this.sel : (shown[0]||null), {keepDetailScroll:false, scroll:keep});
    }
  },
  /* Master-Detail: Begriff wählen, Liste markieren, Antwort rechts zeigen */
  select(id, opts={}){
    const v=this.view.el, detail=$('#learnDetail',v);
    const changed = id!==this.sel;
    this.sel = id;
    v.querySelectorAll('#learnList .lrow').forEach(r=>{
      const on = r.dataset.id===id;
      r.tabIndex = on ? 0 : -1;
      if(on) r.setAttribute('aria-current','true'); else r.removeAttribute('aria-current');
    });
    const row = id ? document.getElementById('row-'+id) : null;
    if(!row && v.querySelector('#learnList .lrow')) v.querySelector('#learnList .lrow').tabIndex = 0;
    if(!id){
      detail.innerHTML = `<div class="ld-empty">${ico('learn')}<p>Kein Begriff ausgewählt.</p></div>`;
      return;
    }
    if(changed || !detail.querySelector('.ld-body')) this.drawDetail(BY_ID[id]);
    if(changed) detail.scrollTop = 0;
    if(row){
      if(opts.focus) row.focus({preventScroll:true});
      if(opts.focus || opts.scroll) this.scrollRow(row, !!opts.scroll);
    }
  },
  /* Nur die Listen-Scrollfläche bewegen (scrollIntoView würde auch die Seite verschieben) */
  scrollRow(row, center){
    const list=$('#learnList',this.view.el), lr=list.getBoundingClientRect(), rr=row.getBoundingClientRect();
    const head=40, top=rr.top-lr.top+list.scrollTop;
    if(center) list.scrollTop = top - (list.clientHeight-rr.height)/2;
    else if(rr.top < lr.top+head) list.scrollTop = top-head-8;
    else if(rr.bottom > lr.bottom-8) list.scrollTop = top+rr.height-list.clientHeight+8;
  },
  drawDetail(t){
    const detail=$('#learnDetail',this.view.el), lv=level(t.id);
    const keep = detail.scrollTop;
    detail.innerHTML = `
      <header class="ld-head">
        <p class="ld-meta"><span class="cat-tag">${esc(CATS[t.c])}</span><span class="callno">${CALL_NO[t.id]}</span>${t.f?`<span class="ld-kern">Kernthema</span>${helpTip('Kernthema')}`:''}${lv!=='neu'?`<span class="lvl ${lv}">${LEVEL_LABEL[lv]}</span>`:''}</p>
        <h2 class="ld-title" id="learnDetailTitle" tabindex="-1">${termHTML(t)}</h2>
      </header>
      <div class="def ld-body">${this.bodyHTML(t)}</div>`;
    detail.setAttribute('aria-labelledby','learnDetailTitle'); detail.removeAttribute('aria-label');
    detail.scrollTop = keep;
  },
  resetFilters(){
    const v=this.view.el;
    this.q=''; $('#learnSearch',v).value=''; this.cats=new Set(CAT_ORDER); this.classics=false; this.open=false; this.order=null; $('#kernHint',v).hidden=true; $('#fShuffle',v).setAttribute('aria-pressed','false');
    $('#fClassics',v).setAttribute('aria-pressed','false'); $('#fOpen',v).setAttribute('aria-pressed','false');
    this.buildChips(); this.draw(); this.measure();
  },
  refreshCard(id){
    const t = BY_ID[id];
    if(this.md){
      const r = document.getElementById('row-'+id); if(r) r.innerHTML = this.rowHTML(t);
      if(this.sel===id) this.drawDetail(t);
      return;
    }
    const d = document.getElementById('card-'+id); if(!d) return;
    $('summary',d).innerHTML = this.summaryHTML(t);
    if(d.dataset.filled) $('.def',d).innerHTML = this.bodyHTML(t);
  },
  reveal(id){
    if(this.md){
      if(!document.getElementById('row-'+id)) this.resetFilters();
      if(!document.getElementById('row-'+id)) return;
      this.select(id);
      setTimeout(()=>{ const r=document.getElementById('row-'+id); if(!r) return; this.select(id,{scroll:true}); r.focus({preventScroll:true}); },60);
      return;
    }
    let d = document.getElementById('card-'+id);
    if(!d){ this.resetFilters(); d = document.getElementById('card-'+id); }
    if(d){ d.open = true; setTimeout(()=>{ d.scrollIntoView({behavior:REDUCED()?'auto':'smooth', block:'center'}); $('summary',d).focus({preventScroll:true}); },60); }
  }
};
Learn.view = {id:'lernen', label:'Lernen', icon:'learn', render:(o)=>Learn.render(o)};
