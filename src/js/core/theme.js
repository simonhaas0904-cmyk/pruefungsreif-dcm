'use strict';
/* ================= THEME ================= */
function applyTheme(){
  const t = S.settings.theme;
  if(t==='light' || t==='dark') document.documentElement.setAttribute('data-theme', t);
  else document.documentElement.removeAttribute('data-theme');
}
