"use strict";
// Desenho: cenário procedural, carros, porcos, pessoas e polícia

function visible(x,y,w,h){
  return x+w>cam.x-20 && x<cam.x+VW+20 && y+h>cam.y-20 && y<cam.y+VH+20;
}

function drawWorld(){
  // calçadas (fundo)
  ctx.fillStyle='#cfc6b4'; ctx.fillRect(0,0,WW,WH);
  // quadriculado da calçada (igual à primeira versão)
  ctx.strokeStyle='#b8ae9c'; ctx.lineWidth=1; ctx.beginPath();
  for(let x=0;x<=WW;x+=60){ ctx.moveTo(x,0); ctx.lineTo(x,WH); }
  for(let y=0;y<=WH;y+=60){ ctx.moveTo(0,y); ctx.lineTo(WW,y); }
  ctx.stroke();
  // pistas
  ctx.fillStyle='#4a4c55';
  for(const v of vroads) ctx.fillRect(v.x+SIDEWALK,0,ROAD-2*SIDEWALK,WH);
  for(const h of hroads) ctx.fillRect(0,h.y+SIDEWALK,WW,ROAD-2*SIDEWALK);
  // divisórias centrais tracejadas
  ctx.fillStyle='#ffd54a';
  for(const v of vroads) for(let y=0;y<WH;y+=60) ctx.fillRect(v.x+ROAD/2-2,y,4,30);
  for(const h of hroads) for(let x=0;x<WW;x+=60) ctx.fillRect(x,h.y+ROAD/2-2,30,4);
  for(const c of confetti){ ctx.fillStyle=c.c; ctx.fillRect(c.x,c.y,c.s,c.s); }
  holes.forEach(drawHole);
}

// Prédio com 7 a 10 andares: a fachada sobe a partir da base (footprint)
function drawBlock(b){
  const H=b.floors*FLOOR_H+10, top=b.y+b.h-H;
  ctx.fillStyle=b.c; ctx.fillRect(b.x,top,b.w,H);
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(b.x,top,b.w,8);             // topo
  for(let f=0;f<b.floors-1;f++){                                             // andares (térreo tem porta)
    const wy=top+12+f*FLOOR_H;
    for(let x=b.x+14;x<b.x+b.w-22;x+=44){
      ctx.fillStyle='#2a3a4a'; ctx.fillRect(x,wy,22,26);
      ctx.fillStyle='rgba(255,255,200,0.6)'; ctx.fillRect(x+3,wy+3,8,8);
    }
  }
  ctx.fillStyle='#000'; ctx.fillRect(b.x+b.w/2-8,b.y+b.h-22,16,22);          // porta
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(b.x,b.y+b.h,b.w,3);          // sombra da base
  ctx.strokeStyle='rgba(0,0,0,0.35)'; ctx.lineWidth=2; ctx.strokeRect(b.x+1,top+1,b.w-2,H-2);
}
function drawLamp(s){
  const x=s.x+5, y=s.y+5;
  ctx.fillStyle='#333'; ctx.fillRect(x-2,y-30,4,34);
  ctx.fillStyle='rgba(255,240,150,0.22)'; ctx.beginPath(); ctx.arc(x,y-32,14,0,6.28); ctx.fill();
  ctx.fillStyle='#ffe98a'; ctx.beginPath(); ctx.arc(x,y-32,4,0,6.28); ctx.fill();
}
// Semáforo do cruzamento (mostra o estado do eixo horizontal)
function drawLight(s){
  const green=((elapsed+s.cr.off)%TL_PERIOD)<TL_PERIOD/2;
  ctx.fillStyle='#333'; ctx.fillRect(s.x+3,s.y-14,4,26);
  ctx.fillStyle='#222'; ctx.fillRect(s.x-1,s.y-26,14,13);
  ctx.fillStyle=green?'#2b3b2b':'#ff3b30'; ctx.beginPath(); ctx.arc(s.x+6,s.y-22,3,0,6.28); ctx.fill();
  ctx.fillStyle=green?'#3dff5a':'#2b3b2b'; ctx.beginPath(); ctx.arc(s.x+6,s.y-16,3,0,6.28); ctx.fill();
}
function drawHole(h){
  ctx.fillStyle='#8a8a8a'; ctx.beginPath(); ctx.arc(h.x,h.y,h.r+4,0,6.28); ctx.fill();
  ctx.fillStyle='#120d08'; ctx.beginPath(); ctx.arc(h.x,h.y,h.r,0,6.28); ctx.fill();
  ctx.fillStyle='#2b2118'; ctx.beginPath(); ctx.arc(h.x,h.y+3,h.r-6,0,6.28); ctx.fill();
}
// Carro visto de cima, desenhado na horizontal (local) e rotacionado quando está na vertical
function drawCarShape(x,y,w,h,color,dir){
  ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fillRect(x+3,y+h-2,w,5);
  ctx.fillStyle='#111';
  ctx.fillRect(x+6,y-3,10,5); ctx.fillRect(x+w-16,y-3,10,5);
  ctx.fillRect(x+6,y+h-2,10,5); ctx.fillRect(x+w-16,y+h-2,10,5);
  ctx.fillStyle=color; ctx.fillRect(x,y,w,h);
  ctx.fillStyle='#9fd3ff'; ctx.fillRect(x+w*0.3,y+5,w*0.4,h-10);
  ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(x+w*0.3,y+h/2-1,w*0.4,2);
  ctx.fillStyle='#fff6a0';
  if(dir>0){ ctx.fillRect(x+w-3,y+4,3,5); ctx.fillRect(x+w-3,y+h-9,3,5); ctx.fillStyle='#e02020'; ctx.fillRect(x,y+4,3,5); ctx.fillRect(x,y+h-9,3,5); }
  else { ctx.fillRect(x,y+4,3,5); ctx.fillRect(x,y+h-9,3,5); ctx.fillStyle='#e02020'; ctx.fillRect(x+w-3,y+4,3,5); ctx.fillRect(x+w-3,y+h-9,3,5); }
  ctx.strokeStyle='rgba(0,0,0,0.4)'; ctx.lineWidth=1; ctx.strokeRect(x+0.5,y+0.5,w-1,h-1);
}
function drawParked(s){
  ctx.save(); ctx.translate(s.x+s.w/2,s.y+s.h/2);
  if(s.axis==='v') ctx.rotate(Math.PI/2);
  drawCarShape(-30,-16,60,32,s.c,1);
  ctx.restore();
}
function drawCar(c){
  ctx.save();
  ctx.translate(c.axis==='h'?c.pos:c.lane, c.axis==='h'?c.lane:c.pos);
  if(c.axis==='v') ctx.rotate(Math.PI/2);
  drawCarShape(-30,-16,60,32,c.color,c.dir);
  ctx.restore();
}

// ---------- DESENHO: PERSONAGENS ----------
function drawShadow(rx){ ctx.fillStyle='rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(0,1,rx,3.5,0,0,6.28); ctx.fill(); }

// Porco bípede (jogador e músicos)
function drawPig(x,y,o){
  const f=o.facing||1, w=o.walk||0;
  const bob=o.walk?Math.abs(Math.sin(w))*1.5:0;
  const s=Math.sin(w)*3;
  ctx.save(); ctx.translate(Math.round(x),Math.round(y-bob));
  drawShadow(10);
  // pernas e pés
  ctx.fillStyle='#2b2b3d';
  ctx.fillRect(-5,-10,4,10+s*0.5); ctx.fillRect(1,-10,4,10-s*0.5);
  ctx.fillStyle='#3e2723'; ctx.fillRect(-6,-1+s*0.3,6,3); ctx.fillRect(0,-1-s*0.3,6,3);
  // corpo (camisa de fantasia)
  ctx.fillStyle=o.shirt||'#e53935'; ctx.fillRect(-8,-25,16,16);
  ctx.fillStyle='rgba(255,255,255,0.5)'; ctx.fillRect(-8,-19,16,2);
  // braço esquerdo
  ctx.fillStyle=PIG; ctx.fillRect(-11,-23+s*0.3,3,11);
  // braço direito (segura o instrumento)
  const rx=f>0?8:-11;
  const hx=rx+1, hy=o.playing?-35:-12;
  ctx.fillStyle=PIG;
  if(o.playing) ctx.fillRect(rx,-34,3,11); else ctx.fillRect(rx,-22+s*0.3,3,11);
  // cabeça
  ctx.fillStyle=PIG; ctx.beginPath(); ctx.ellipse(0,-33,9,8,0,0,6.28); ctx.fill();
  ctx.fillStyle=PIG_D;
  ctx.beginPath(); ctx.moveTo(-7,-39); ctx.lineTo(-10,-47); ctx.lineTo(-2,-40); ctx.fill();
  ctx.beginPath(); ctx.moveTo(7,-39); ctx.lineTo(10,-47); ctx.lineTo(2,-40); ctx.fill();
  // focinho e olho
  ctx.beginPath(); ctx.ellipse(f*8,-31,4,3.5,0,0,6.28); ctx.fill();
  ctx.fillStyle='#8a3550'; ctx.fillRect(f*8-2,-32,1.5,1.5); ctx.fillRect(f*8+1,-32,1.5,1.5);
  ctx.fillStyle='#111'; ctx.fillRect(f*3-1,-36,2,2.5);
  // chapéu de carnaval
  ctx.fillStyle=o.hat||'#ffd700'; ctx.fillRect(-8,-42,16,3); ctx.fillRect(-6,-50,12,9);
  ctx.fillStyle='#fff'; ctx.fillRect(-6,-44,12,1.5);
  // instrumento
  if(o.inst) drawInstrument(o.inst,f,hx,hy,o.playing,w);
  ctx.restore();
}
function drawInstrument(inst,f,hx,hy,playing,w){
  if(inst==='trompete'){
    ctx.strokeStyle='#ffd23f'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(hx,hy); ctx.lineTo(hx+f*10,hy); ctx.lineTo(hx+f*10,hy+2); ctx.lineTo(hx+f*16,hy+2); ctx.stroke();
    ctx.fillStyle='#e6b422';
    ctx.beginPath(); ctx.moveTo(hx+f*16,hy-1); ctx.lineTo(hx+f*22,hy-4); ctx.lineTo(hx+f*22,hy+7); ctx.lineTo(hx+f*16,hy+4); ctx.fill();
  } else if(inst==='sax'){
    ctx.strokeStyle='#d4a017'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.moveTo(hx,hy); ctx.lineTo(hx+f*3,hy+12); ctx.lineTo(hx+f*8,hy+14); ctx.stroke();
    ctx.fillStyle='#f0c020';
    ctx.beginPath(); ctx.moveTo(hx+f*6,hy+9); ctx.lineTo(hx+f*12,hy+7); ctx.lineTo(hx+f*12,hy+12); ctx.lineTo(hx+f*6,hy+14); ctx.fill();
  } else if(inst==='caixa'){
    ctx.fillStyle='#c62828'; ctx.fillRect(-7,-21,14,10);
    ctx.fillStyle='#f5f5f5'; ctx.fillRect(-7,-21,14,2);
    ctx.strokeStyle='#fff'; ctx.lineWidth=1;
    for(let i=-5;i<=5;i+=2){ ctx.beginPath(); ctx.moveTo(i,-19); ctx.lineTo(i,-12); ctx.stroke(); }
    const k=playing?Math.sin(w*2)*3:0;
    ctx.strokeStyle='#8d6e63'; ctx.lineWidth=1.5;
    ctx.beginPath(); ctx.moveTo(-10,-30-k); ctx.lineTo(-5,-20); ctx.moveTo(10,-30+k); ctx.lineTo(5,-20); ctx.stroke();
  } else if(inst==='bumbo'){
    ctx.fillStyle='#c2185b'; ctx.fillRect(-11,-22,22,16);
    ctx.fillStyle='#f5f5f5'; ctx.fillRect(-11,-22,22,3);
    ctx.fillStyle='#ffd23f'; ctx.fillRect(-11,-9,22,3);
    const k=playing?Math.sin(w*2)*3:0;
    ctx.strokeStyle='#8d6e63'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(-14,-34-k); ctx.lineTo(-8,-22); ctx.stroke();
  } else if(inst==='tuba'){
    ctx.strokeStyle='#e0b030'; ctx.lineWidth=3;
    ctx.beginPath(); ctx.arc(0,-16,8,0,6.28); ctx.stroke();
    ctx.beginPath(); ctx.arc(0,-16,4,0,6.28); ctx.stroke();
    ctx.fillStyle='#c99a1a';
    ctx.beginPath(); ctx.moveTo(f*6,-26); ctx.lineTo(f*14,-30); ctx.lineTo(f*14,-18); ctx.lineTo(f*6,-20); ctx.fill();
  } else if(inst==='surdo'){
    ctx.fillStyle='#1e63c8'; ctx.fillRect(-9,-22,18,14);
    ctx.fillStyle='#f5f5f5'; ctx.fillRect(-9,-22,18,2);
    ctx.fillStyle='#ffd23f'; ctx.fillRect(-9,-12,18,2);
    const k=playing?Math.sin(w*2)*3:0;
    ctx.strokeStyle='#8d6e63'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(-12,-32-k); ctx.lineTo(-6,-22); ctx.moveTo(12,-32+k); ctx.lineTo(6,-22); ctx.stroke();
  }
}
// Pessoa comum
function drawHuman(p){
  const f=p.facing||1, w=p.walk||0, s=Math.sin(w)*3;
  ctx.save(); ctx.translate(Math.round(p.x),Math.round(p.y-(p.walk?Math.abs(Math.sin(w))*1.5:0)));
  drawShadow(9);
  ctx.fillStyle='#37474f'; ctx.fillRect(-5,-11,4,11+s*0.5); ctx.fillRect(1,-11,4,11-s*0.5);
  ctx.fillStyle=p.shirt; ctx.fillRect(-7,-27,14,17);
  ctx.fillStyle=p.skin; ctx.fillRect(-10,-25+s*0.3,3,12); ctx.fillRect(7,-25-s*0.3,3,12);
  ctx.beginPath(); ctx.arc(0,-34,8,0,6.28); ctx.fill();
  ctx.fillStyle=p.hair; ctx.beginPath(); ctx.arc(0,-35,8.5,Math.PI,0); ctx.fill(); ctx.fillRect(-8,-35,3,6);
  ctx.fillStyle='#111'; ctx.fillRect(f*2-1,-34,2,2);
  if(p.partyHat){ ctx.fillStyle=p.hat; ctx.fillRect(-9,-44,18,3); ctx.fillRect(-6,-50,12,7); }
  ctx.restore();
}
// Policial
function drawPolice(p){
  const f=p.facing||1, w=p.walk||0, s=Math.sin(w)*3;
  ctx.save(); ctx.translate(Math.round(p.x),Math.round(p.y));
  drawShadow(9);
  ctx.fillStyle='#1b2a4a'; ctx.fillRect(-5,-11,4,11+s*0.5); ctx.fillRect(1,-11,4,11-s*0.5);
  ctx.fillStyle='#1f3c88'; ctx.fillRect(-8,-27,16,17);
  ctx.fillStyle='#ffd54f'; ctx.fillRect(-8,-24,16,2);
  ctx.fillStyle='#f1c27d'; ctx.beginPath(); ctx.arc(0,-35,8,0,6.28); ctx.fill();
  ctx.fillStyle='#1f3c88'; ctx.fillRect(-9,-43,18,4); ctx.fillRect(-7,-47,14,5);
  ctx.fillStyle='#111'; ctx.fillRect(f*2-1,-34,2,2);
  ctx.fillStyle=(Math.floor(elapsed*8)%2)?'#ff2020':'#2060ff'; ctx.fillRect(-4,-52,8,3);
  ctx.restore();
}


// ---------- ITENS ----------
function drawBeer(x,y){
  const b=Math.sin(elapsed*4)*1.5;
  ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(x,y+6,7,3,0,0,6.28); ctx.fill();
  ctx.fillStyle='#6b3e12'; ctx.fillRect(x-6,y-10+b,12,16);     // garrafa
  ctx.fillStyle='#8a5a22'; ctx.fillRect(x-2,y-16+b,4,6);       // gargalo
  ctx.fillStyle='#ffd23f'; ctx.fillRect(x-6,y-6+b,12,6);       // rótulo
  ctx.fillStyle='#e0e0e0'; ctx.fillRect(x-3,y-18+b,6,3);       // tampa
}
// Duas letras "MD" piscando com cores que mudam
function drawMD(x,y){
  const h=(elapsed*240)%360;
  ctx.save();
  ctx.font='bold 26px Arial'; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.lineWidth=3; ctx.strokeStyle='#000';
  ctx.globalAlpha=0.65+0.35*Math.sin(elapsed*8);
  ctx.strokeText('M',x-12,y); ctx.strokeText('D',x+12,y);
  ctx.fillStyle=`hsl(${h},100%,55%)`; ctx.fillText('M',x-12,y);
  ctx.fillStyle=`hsl(${(h+180)%360},100%,55%)`; ctx.fillText('D',x+12,y);
  ctx.restore();
}

// Bolo de dinheiro escrito "arrego"
function drawArrego(x,y){
  const b=Math.sin(elapsed*4+1)*1.5;
  ctx.save(); ctx.translate(x,y); ctx.scale(1.8,1.8);            // item maior
  ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0,6,9,3,0,0,6.28); ctx.fill();
  ctx.fillStyle='#2e7d32'; ctx.fillRect(-17,-9+b,34,16);         // maço de notas
  ctx.fillStyle='#c8e6c9'; ctx.fillRect(-17,-4+b,34,4);          // faixa
  ctx.fillStyle='#1b5e20'; ctx.font='bold 7px Arial'; ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.fillText('arrego',0,-2+b);
  ctx.restore();
}
// Ambulante: humano pedalando um triciclo com carrinho atrás
function drawVendor(v){
  const f=v.facing||1, w=v.walk||0, s=Math.sin(w)*2;
  ctx.save(); ctx.translate(Math.round(v.x),Math.round(v.y));
  ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.ellipse(0,2,26,7,0,0,6.28); ctx.fill();
  // carrinho (atrás do triciclo)
  ctx.fillStyle='#8d6e63'; ctx.fillRect(-f*30-9,-20,18,14);
  ctx.fillStyle=v.tray; ctx.fillRect(-f*30-9,-26,18,6);
  ctx.fillStyle='#fff'; ctx.fillRect(-f*30-9,-20,18,2);
  // rodas
  ctx.fillStyle='#111';
  ctx.beginPath(); ctx.arc(-14,-2,5,0,6.28); ctx.fill();
  ctx.beginPath(); ctx.arc(14,-2,5,0,6.28); ctx.fill();
  ctx.beginPath(); ctx.arc(f*6,-2,4,0,6.28); ctx.fill();
  // estrutura do triciclo
  ctx.fillStyle='#455a64'; ctx.fillRect(-16,-9,32,3); ctx.fillRect(f*6-1,-12,3,10);
  // pernas no pedal
  ctx.fillStyle='#37474f'; ctx.fillRect(-3,-18+s,4,9); ctx.fillRect(1,-18-s,4,9);
  // corpo
  ctx.fillStyle=v.shirt; ctx.fillRect(-7,-30,14,14);
  ctx.fillStyle=v.skin; ctx.beginPath(); ctx.arc(0,-37,8,0,6.28); ctx.fill();
  ctx.fillStyle='#222'; ctx.fillRect(f*2-1,-37,2,2);
  ctx.fillStyle='#d9b26a'; ctx.fillRect(-12,-43,24,3); ctx.fillRect(-6,-49,12,7);  // chapéu de palha
  ctx.restore();
}
