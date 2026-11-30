'use strict';
/* ================= QR-CODE (U5, ohne Bibliothek, offline) =================
   Minimaler Encoder nach ISO/IEC 18004: Byte-Modus, Fehlerkorrektur M, Versionen 1–6 (bis 106 Byte –
   reicht für die App-Adresse). Maske wird nach den Strafpunkten der Norm gewählt.
   qrMatrix(text) → Array von Zeilen mit true = dunkel; qrSVG(text) → SVG mit 4 Modulen Ruhezone. */
const QR_M = [ /* [Datenbytes je Block, Anzahl Blöcke, EC-Bytes je Block] für Version 1–6, Level M */
  null, [16,1,10], [28,1,16], [44,1,26], [32,2,18], [43,2,24], [27,4,16] ];
const QR_ALIGN = [null, [], [6,18], [6,22], [6,26], [6,30], [6,34]];
function qrRS(data, ecLen){
  /* Galois-Feld GF(256), Polynom 0x11D; Generator (x-α^0)…(x-α^(ecLen-1)) */
  const exp=new Array(512), log=new Array(256); let x=1;
  for(let i=0;i<255;i++){ exp[i]=x; log[x]=i; x<<=1; if(x&256) x^=0x11D; }
  for(let i=255;i<512;i++) exp[i]=exp[i-255];
  const mul=(a,b)=>a&&b?exp[log[a]+log[b]]:0;
  let gen=[1];
  for(let i=0;i<ecLen;i++){ const ng=new Array(gen.length+1).fill(0); gen.forEach((c,j)=>{ ng[j]^=c; ng[j+1]^=mul(c,exp[i]); }); gen=ng; }
  const res=new Array(ecLen).fill(0);
  data.forEach(b=>{ const f=b^res.shift(); res.push(0); for(let i=0;i<ecLen;i++) res[i]^=mul(gen[i+1],f); });
  return res;
}
function qrMatrix(text){
  const bytes=[...new TextEncoder().encode(text)];
  let ver=1; while(ver<=6 && QR_M[ver][0]*QR_M[ver][1] < bytes.length+2) ver++;
  if(ver>6) throw new Error('Text zu lang für den QR-Code');
  const [dPer, nBlk, ecPer]=QR_M[ver], cap=dPer*nBlk, size=17+4*ver;
  /* Bitstrom: Modus 0100, Länge (8 Bit), Daten, Terminator, auf Byte auffüllen, Füllbytes 0xEC/0x11 */
  const bits=[]; const put=(v,n)=>{ for(let i=n-1;i>=0;i--) bits.push((v>>>i)&1); };
  put(4,4); put(bytes.length,8); bytes.forEach(b=>put(b,8));
  put(0, Math.min(4, cap*8-bits.length)); while(bits.length%8) bits.push(0);
  const data=[]; for(let i=0;i<bits.length;i+=8) data.push(parseInt(bits.slice(i,i+8).join(''),2));
  for(let p=0; data.length<cap; p++) data.push(p%2?0x11:0xEC);
  /* Blöcke + Fehlerkorrektur, dann verschachteln */
  const blocks=[], ecs=[];
  for(let b=0;b<nBlk;b++){ const d=data.slice(b*dPer,(b+1)*dPer); blocks.push(d); ecs.push(qrRS(d,ecPer)); }
  const cw=[]; for(let i=0;i<dPer;i++) blocks.forEach(d=>cw.push(d[i])); for(let i=0;i<ecPer;i++) ecs.forEach(e=>cw.push(e[i]));
  /* Funktionsmuster */
  const m=[...Array(size)].map(()=>new Array(size).fill(false)), fn=[...Array(size)].map(()=>new Array(size).fill(false));
  const set=(r,c,v)=>{ m[r][c]=v; fn[r][c]=true; };
  const finder=(r0,c0)=>{ for(let r=-1;r<=7;r++) for(let c=-1;c<=7;c++){ const rr=r0+r, cc=c0+c; if(rr<0||cc<0||rr>=size||cc>=size) continue;
    const on = r>=0&&r<=6&&c>=0&&c<=6 && (r===0||r===6||c===0||c===6||(r>=2&&r<=4&&c>=2&&c<=4)); set(rr,cc,on); } };
  finder(0,0); finder(0,size-7); finder(size-7,0);
  for(let i=8;i<size-8;i++){ set(6,i,i%2===0); set(i,6,i%2===0); }
  const al=QR_ALIGN[ver];
  al.forEach(r=>al.forEach(c=>{ if(fn[r][c]) return; for(let dr=-2;dr<=2;dr++) for(let dc=-2;dc<=2;dc++) set(r+dr,c+dc, Math.max(Math.abs(dr),Math.abs(dc))!==1); }));
  set(size-8,8,true);   /* dunkles Modul */
  for(let i=0;i<9;i++){ if(!fn[8][i]) set(8,i,false); if(!fn[i][8]) set(i,8,false); }   /* Formatbereiche reservieren */
  for(let i=0;i<8;i++){ set(8,size-1-i,false); set(size-1-i,8,false); }
  /* Daten im Zickzack von unten rechts einsetzen */
  const all=[]; cw.forEach(b=>{ for(let i=7;i>=0;i--) all.push((b>>>i)&1); });
  let k=0;
  for(let right=size-1; right>=1; right-=2){
    if(right===6) right=5;
    for(let vert=0; vert<size; vert++) for(let j=0;j<2;j++){
      const c=right-j, up=((right+1)&2)===0, r=up?size-1-vert:vert;
      if(!fn[r][c]){ m[r][c] = k<all.length ? !!all[k] : false; k++; }
    }
  }
  /* Maske wählen */
  const MASKS=[(r,c)=>(r+c)%2===0,(r)=>r%2===0,(r,c)=>c%3===0,(r,c)=>(r+c)%3===0,(r,c)=>(Math.floor(r/2)+Math.floor(c/3))%2===0,
    (r,c)=>r*c%2+r*c%3===0,(r,c)=>(r*c%2+r*c%3)%2===0,(r,c)=>((r+c)%2+r*c%3)%2===0];
  const format=(mask)=>{ const d=(0<<3)|mask; let rem=d; for(let i=0;i<10;i++) rem=(rem<<1)^((rem>>>9)*0x537); return ((d<<10)|rem)^0x5412; };
  const apply=(mask)=>{ const g=m.map(r=>r.slice());
    for(let r=0;r<size;r++) for(let c=0;c<size;c++) if(!fn[r][c] && MASKS[mask](r,c)) g[r][c]=!g[r][c];
    const f=format(mask), bit=i=>((f>>>i)&1)===1;
    /* g[Zeile][Spalte]: erste Kopie senkrecht in Spalte 8 und waagerecht in Zeile 8, zweite an den anderen Findern */
    for(let i=0;i<=5;i++) g[i][8]=bit(i);
    g[7][8]=bit(6); g[8][8]=bit(7); g[8][7]=bit(8);
    for(let i=9;i<15;i++) g[8][14-i]=bit(i);
    for(let i=0;i<8;i++) g[8][size-1-i]=bit(i);
    for(let i=8;i<15;i++) g[size-15+i][8]=bit(i);
    g[size-8][8]=true;
    return g; };
  const penalty=g=>{ let p=0;
    const runs=line=>{ let s=0, run=1; for(let i=1;i<=line.length;i++){ if(i<line.length && line[i]===line[i-1]) run++; else { if(run>=5) s+=run-2; run=1; } } return s; };
    const pat=line=>{ let s=0; const a=[1,0,1,1,1,0,1]; for(let i=0;i+7<=line.length;i++){ if(a.every((v,j)=>line[i+j]===!!v)){
      const before=line.slice(Math.max(0,i-4),i), after=line.slice(i+7,i+11);
      if((i<4||before.every(x=>!x)) && before.length>=0 && (after.length<4 ? true : after.every(x=>!x))) s+=40; } } return s; };
    for(let r=0;r<size;r++){ p+=runs(g[r]); p+=pat(g[r]); }
    for(let c=0;c<size;c++){ const col=g.map(r=>r[c]); p+=runs(col); p+=pat(col); }
    for(let r=0;r<size-1;r++) for(let c=0;c<size-1;c++){ const v=g[r][c]; if(g[r][c+1]===v && g[r+1][c]===v && g[r+1][c+1]===v) p+=3; }
    const dark=g.reduce((a,r)=>a+r.filter(Boolean).length,0); p+=Math.floor(Math.abs(dark*20-size*size*10)/(size*size))*10;
    return p; };
  let best=null, bestP=Infinity;
  for(let mask=0;mask<8;mask++){ const g=apply(mask), p=penalty(g); if(p<bestP){ bestP=p; best=g; } }
  return best;
}
function qrSVG(text, {label='QR-Code'}={}){
  const g=qrMatrix(text), n=g.length, q=4; let d='';
  g.forEach((row,r)=>row.forEach((on,c)=>{ if(on) d+=`M${c+q} ${r+q}h1v1h-1z`; }));
  return `<svg class="qr" viewBox="0 0 ${n+2*q} ${n+2*q}" role="img" aria-label="${esc(label)}" shape-rendering="crispEdges"><rect class="qr-bg" width="100%" height="100%"/><path class="qr-fg" d="${d}"/></svg>`;
}
