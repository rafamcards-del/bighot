"use strict";
// Render, interface, controles e laço principal

function render(){
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle='#000'; ctx.fillRect(0,0,VW,VH);
  ctx.setTransform(1,0,0,1,-Math.round(cam.x),-Math.round(cam.y));
  drawWorld();
  // itens no chão e alcance da cerveja
  ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.arc(player.x,player.y,followRange(),0,6.28); ctx.stroke();
  for(const it of pickups){
    if(it.kind==='beer') drawBeer(it.x,it.y);
    else if(it.kind==='md') drawMD(it.x,it.y);
    else drawArrego(it.x,it.y);
  }
  const items=[];
  // prédios, carros estacionados e postes entram na mesma ordem de profundidade:
  // quem está atrás de um prédio fica escondido por ele
  for(const s of solids){
    if(s.kind==='block' && visible(s.x,s.y-FLOOR_H*11,s.w,s.h+FLOOR_H*11)) items.push({y:s.y+s.h, fn:()=>drawBlock(s)});
    else if(s.kind==='parked' && visible(s.x,s.y,s.w,s.h)) items.push({y:s.y+s.h, fn:()=>drawParked(s)});
    else if(s.kind==='lamp') items.push({y:s.y+10, fn:()=>drawLamp(s)});
    else if(s.kind==='light') items.push({y:s.y+12, fn:()=>drawLight(s)});
  }
  for(const c of cars) items.push({y:c.axis==='h'?c.lane:c.pos, fn:()=>drawCar(c)});
  for(const p of people) if(!p.dead) items.push({y:p.y, fn:()=>drawHuman(p)});
  for(const m of musicians) if(!m.dead) items.push({y:m.y, fn:()=>drawPig(m.x,m.y,{shirt:m.shirt,hat:m.hat,inst:m.inst,playing:m.state==='follow',walk:m.walk,facing:m.facing})});
  for(const p of police) items.push({y:p.y, fn:()=>drawPolice(p)});
  for(const v of vendors) items.push({y:v.y, fn:()=>drawVendor(v)});
  if(!(player.stun>0 && Math.floor(elapsed*10)%2===0)){
    items.push({y:player.y, fn:()=>drawPig(player.x,player.y,{shirt:player.shirt,hat:player.hat,inst:'trompete',playing:player.playing,walk:player.walk,facing:player.facing})});
  }
  items.sort((a,b)=>a.y-b.y);
  for(const it of items) it.fn();
  // notas e textos flutuantes
  ctx.textAlign='center'; ctx.textBaseline='middle';
  for(const n of notes){
    ctx.globalAlpha=Math.min(1,n.life); ctx.font='bold 16px Arial'; ctx.fillStyle='#ffe066';
    ctx.fillText(n.ch,n.x,n.y);
  }
  for(const t of texts){
    ctx.globalAlpha=Math.min(1,t.life); ctx.font='bold 13px Arial';
    ctx.lineWidth=3; ctx.strokeStyle='#000'; ctx.strokeText(t.t,t.x,t.y);
    ctx.fillStyle='#fff'; ctx.fillText(t.t,t.x,t.y);
  }
  ctx.globalAlpha=1;
  // interface (coordenadas da tela)
  ctx.setTransform(1,0,0,1,0,0);
  if(state==='play') drawHUD();
  else if(state==='menu') menuScreen();
  else overScreen();
}

function fmt(sec){ const s=Math.ceil(sec), m=Math.floor(s/60), r=s%60; return m+':'+(r<10?'0':'')+r; }
function panel(x,y,w,h){ ctx.fillStyle='rgba(0,0,0,0.55)'; ctx.fillRect(x,y,w,h); ctx.strokeStyle='#ffd23f'; ctx.lineWidth=2; ctx.strokeRect(x+1,y+1,w-2,h-2); }

function drawHUD(){
  const {F,M,total}=counts();
  const need=Math.ceil(F/MUSIC_RATIO);
  const left=Math.max(0,GAME_TIME-elapsed);
  ctx.textAlign='left'; ctx.textBaseline='top';
  panel(10,10,270,150);
  ctx.font='bold 16px Arial';
  ctx.fillStyle=left<10?'#ff5a4a':'#fff';
  ctx.fillText('Tempo: '+fmt(left),22,20);
  ctx.fillStyle='#fff'; ctx.font='bold 15px Arial';
  ctx.fillText('Pessoas seguindo: '+F,22,44);
  ctx.fillText('Músicos: '+M+'  (precisa de '+need+')',22,66);
  ctx.fillText('Pontos: '+Math.floor(score),22,88);
  ctx.font='12px Arial'; ctx.fillText('Volume',22,111);
  ctx.fillStyle='#333'; ctx.fillRect(74,112,196,9);
  ctx.fillStyle=loud>80?'#ff3b30':loud>50?'#ffcc00':'#4cd964';
  ctx.fillRect(74,112,196*loud/100,9);
  ctx.fillStyle='#fff'; ctx.font='12px Arial';
  ctx.fillText('Som: '+(muted?'desligado':'ligado')+' (tecla M)',22,132);
  let ey=150;
  ctx.textAlign='left'; ctx.textBaseline='top'; ctx.font='bold 14px Arial';
  if(mdT>0){ ctx.fillStyle='#ff6ec7'; ctx.fillText('MD: '+Math.ceil(mdT)+'s (velocidade x2)',10,ey); ey+=20; }
  if(arregoT>0){ ctx.fillStyle='#8fff8f'; ctx.fillText('Arrego: '+Math.ceil(arregoT)+'s (sem polícia)',10,ey); }
  if(police.length){
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.font='bold 26px Arial';
    ctx.fillStyle=(Math.floor(elapsed*6)%2)?'#ff3b30':'#4da6ff';
    ctx.fillText('POLÍCIA!',VW/2,40);
  }
  ctx.textAlign='center'; ctx.textBaseline='bottom'; ctx.font='12px Arial'; ctx.fillStyle='rgba(255,255,255,0.85)';
  ctx.fillText('Segure ESPAÇO para tocar  |  Setas/WASD para andar  |  M: som',VW/2,VH-8);
}

function overlay(){ ctx.fillStyle='rgba(0,0,0,0.7)'; ctx.fillRect(0,0,VW,VH); ctx.textAlign='center'; ctx.textBaseline='middle'; }
function menuScreen(){
  overlay();
  ctx.fillStyle='#ffd23f'; ctx.font='bold 42px Arial'; ctx.fillText('OINC!',VW/2,110);
  ctx.fillStyle='#fff'; ctx.font='18px Arial';
  const lines=[
    'Você é um porco trompetista tocando na fanfarra de Carnaval!',
    'Segure ESPAÇO para tocar: quem estiver perto e ouvindo te segue.',
    'Setas ou WASD para andar. Carros param na sua frente e formam filas.',
    'Cada 4 pessoas precisam de 1 músico, senão elas vão embora.',
    'Tocar alto demais chama a polícia. Você tem 3 minutos!',
    'Cerveja (+10 s), MD (velocidade x2) e arrego (some com a polícia).',
  ];
  lines.forEach((l,i)=>ctx.fillText(l,VW/2,160+i*30));
  ctx.fillStyle='#76ff03'; ctx.font='bold 22px Arial';
  ctx.fillText('Aperte ENTER para começar  (M liga/desliga o som)',VW/2,400);
}
function overScreen(){
  overlay();
  ctx.fillStyle='#ffd23f'; ctx.font='bold 42px Arial'; ctx.fillText('FIM DA FOLIA!',VW/2,130);
  ctx.fillStyle='#fff'; ctx.font='22px Arial';
  ctx.fillText('Pontuação: '+Math.floor(score),VW/2,220);
  ctx.fillText('Pico de pessoas: '+peak,VW/2,256);
  ctx.fillText('Melhor pontuação: '+bestScore,VW/2,292);
  ctx.fillStyle='#76ff03'; ctx.font='bold 20px Arial';
  ctx.fillText('Aperte ENTER para tocar de novo',VW/2,380);
}

// ---------- CONTROLES E LOOP ----------
window.addEventListener('keydown',e=>{
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
  keys[e.code]=true;
  if(e.code==='KeyM' && !e.repeat) toggleMute();
  if(e.code==='Enter' && !e.repeat && state!=='play'){ audioInit(); resetGame(); state='play'; }
});
window.addEventListener('keyup',e=>{ keys[e.code]=false; });
window.addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; });

function frame(t){
  const now=t/1000;
  const dt=lastT?Math.min(0.05,now-lastT):0; lastT=now;
  if(state==='play') update(dt);
  render();
  requestAnimationFrame(frame);
}

resetGame();
requestAnimationFrame(frame);
