'use strict';
/* ================= NAVIGATION ================= */
const VIEWS = [];   /* {id, label, icon, el, render()} – Module registrieren sich selbst */
let current = null;
function registerView(v){ VIEWS.push(v); }
function buildShell(){
  const bar = $('#tabbar'), host = $('#views');
  VIEWS.forEach(v=>{
    const b = h(`<button class="tab" type="button" data-view="${v.id}"><span class="tab-ico">${ico(v.icon)}</span><span class="tab-label">${v.label}</span></button>`);
    b.addEventListener('click', ()=>go(v.id));
    bar.appendChild(b);
    v.el = h(`<section class="view" id="view-${v.id}" aria-labelledby="title-${v.id}" hidden></section>`);
    host.appendChild(v.el);
  });
}
function go(id, opts={}){
  const v = VIEWS.find(x=>x.id===id) || VIEWS[0];
  VIEWS.forEach(x=>{ x.el.hidden = x!==v; });
  document.querySelectorAll('.tab').forEach(t=>{ if(t.dataset.view===v.id) t.setAttribute('aria-current','page'); else t.removeAttribute('aria-current'); });
  const prev = current; current = v;
  if(prev && prev.leave && prev!==v) prev.leave();
  setSession(false);
  /* Prüfung immer im Fokus-Dunkel wie im Werbevideo, unabhängig von der Systemeinstellung (Tokens: data-focus) */
  if(v.id==='pruefung') document.documentElement.setAttribute('data-focus','dark'); else document.documentElement.removeAttribute('data-focus');
  v.render(opts);
  if(prev!==v){ v.el.classList.remove('enter'); void v.el.offsetWidth; v.el.classList.add('enter'); }
  if(location.hash.slice(1)!==v.id){ try{ history.replaceState(null,'','#'+v.id); }catch(e){} }
  if(!opts.keepScroll) window.scrollTo(0,0);
  if(opts.focus!==false){ const t=$('#title-'+v.id); if(t){ t.setAttribute('tabindex','-1'); t.focus({preventScroll:true}); } }
}

function setSession(on){
  /* Web-App: Die Seitenleiste bleibt in Sitzungen sichtbar und bedienbar – Üben und Prüfung lassen sich
     jederzeit verlassen und später fortsetzen (Practice.leave / Exam.leave pausieren). */
  document.body.classList.toggle('in-session', !!on);
}

function haptic(ms=8){ try{ if(navigator.vibrate) navigator.vibrate(ms); }catch(e){} }
