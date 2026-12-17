"use strict";
// Mundo procedural: cidade em grade, quarteirões, prédios, ruas, carros estacionados e semáforos

function circleRect(x,y,r,s){
  const cx=clamp(x,s.x,s.x+s.w), cy=clamp(y,s.y,s.y+s.h);
  const dx=x-cx, dy=y-cy; return dx*dx+dy*dy<r*r;
}
function carBox(c){
  return c.axis==='h' ? {x:c.pos-30,y:c.lane-16,w:60,h:32} : {x:c.lane-16,y:c.pos-30,w:32,h:60};
}
// Grade espacial: cada célula guarda os prédios que a tocam (colisão rápida)
const CELL=128;
let solidGrid=new Map();
function buildGrid(){
  solidGrid=new Map();
  for(const s of solids){
    for(let cx=Math.floor(s.x/CELL);cx<=Math.floor((s.x+s.w)/CELL);cx++)
      for(let cy=Math.floor(s.y/CELL);cy<=Math.floor((s.y+s.h)/CELL);cy++){
        const k=cx*100000+cy;
        if(!solidGrid.has(k)) solidGrid.set(k,[]);
        solidGrid.get(k).push(s);
      }
  }
}
// Ambulante = triciclo com carrinho: obstáculo físico para pessoas e músicos
function vendorBox(v){ return {x:v.x-26,y:v.y-12,w:52,h:24}; }
function blockedAt(x,y,r,self){
  for(let cx=Math.floor((x-r)/CELL);cx<=Math.floor((x+r)/CELL);cx++)
    for(let cy=Math.floor((y-r)/CELL);cy<=Math.floor((y+r)/CELL);cy++){
      const a=solidGrid.get(cx*100000+cy);
      if(a) for(const s of a) if(circleRect(x,y,r,s)) return true;
    }
  for(const c of cars) if(circleRect(x,y,r,carBox(c))) return true;
  if(self && (self.kind==='person' || self.kind==='musician')){
    for(const v of vendors) if(circleRect(x,y,r,vendorBox(v))) return true;
  }
  return false;
}
// Movimento com colisão (desliza pelos eixos). Se já estiver preso dentro de algo, pode sair.
function moveEnt(e,dx,dy){
  const r=e.r||11;
  if(blockedAt(e.x,e.y,r,e)){ e.x+=dx; e.y+=dy; }
  else{
    if(!blockedAt(e.x+dx,e.y,r,e)) e.x+=dx;
    if(!blockedAt(e.x,e.y+dy,r,e)) e.y+=dy;
  }
  e.x=clamp(e.x,12,WW-12); e.y=clamp(e.y,12,WH-12);
}

function buildCity(){
  solids=[]; holes=[]; trees=[]; confetti=[]; blocks=[]; crossings=[];
  // cada quarteirão tem 4 ou 7 prédios por lado
  const colW=[], rowH=[];
  for(let i=0;i<CITY_COLS;i++) colW.push(pick([4,7])*BW);
  for(let j=0;j<CITY_ROWS;j++) rowH.push(3*BW);

  // ruas verticais e horizontais alternadas com os quarteirões
  vroads=[]; hroads=[];
  const colX=[], rowY=[];
  let x=0;
  for(let i=0;i<=CITY_COLS;i++){
    vroads.push({i,x,w:ROAD});
    x+=ROAD;
    if(i<CITY_COLS){ colX.push(x); x+=colW[i]; }
  }
  WW=x;
  let y=0;
  for(let j=0;j<=CITY_ROWS;j++){
    hroads.push({j,y,h:ROAD});
    y+=ROAD;
    if(j<CITY_ROWS){ rowY.push(y); y+=rowH[j]; }
  }
  WH=y;

  for(let j=0;j<CITY_ROWS;j++) for(let i=0;i<CITY_COLS;i++)
    blocks.push({x:colX[i],y:rowY[j],w:colW[i],h:rowH[j]});
  for(const b of blocks){ buildBlock(b); parkAround(b); }

  // semáforos e postes nas esquinas dos cruzamentos
  for(const v of vroads) for(const h of hroads){
    const cr={vi:v.i,hj:h.j,off:rnd(0,TL_PERIOD)};
    crossings.push(cr);
    solids.push({x:v.x+6,y:h.y+6,w:10,h:12,kind:'light',cr});
    solids.push({x:v.x+ROAD-16,y:h.y+ROAD-16,w:10,h:10,kind:'lamp'});
  }
  // bueiros sem tampa, na pista
  for(let k=0;k<4;k++){
    const b=pick(blocks), v=pick(vroads);
    holes.push({x:v.x+LANE[0],y:rnd(b.y+30,b.y+b.h-30),r:16});
  }
  // confete de carnaval
  for(let i=0;i<300;i++) confetti.push({x:rnd(0,WW),y:rnd(0,WH),c:pick(['#ff4081','#ffd600','#00e5ff','#76ff03','#ff9100','#d500f9']),s:rnd(2,4)});

  buildGrid();
  cars=[];
  for(let k=0;k<24;k++) spawnCar();
}

// Uma fileira de prédios encostada no topo do quarteirão; o resto é calçada.
// A base (footprint) é o que bloqueia; o prédio é desenhado para cima com 7 a 10 andares.
function buildBlock(b){
  const nx=Math.round(b.w/BW);
  for(let i=0;i<nx;i++){
    if(Math.random()<0.18) continue;       // vão entre prédios
    solids.push({x:b.x+i*BW,y:b.y,w:BW-16,h:30,kind:'block',c:pick(FACADES),floors:Math.floor(rnd(7,11))});
  }
}

// Carros estacionados nas vagas das ruas que cercam o quarteirão
function parkAround(b){
  const spots=[
    {axis:'v', c:b.x-ROAD+PARK[1], from:b.y, to:b.y+b.h},
    {axis:'v', c:b.x+b.w+PARK[0], from:b.y, to:b.y+b.h},
    {axis:'h', c:b.y-ROAD+PARK[1], from:b.x, to:b.x+b.w},
    {axis:'h', c:b.y+b.h+PARK[0], from:b.x, to:b.x+b.w},
  ];
  for(const s of spots){
    for(let p=s.from+30;p<s.to-30;p+=80){
      if(Math.random()<0.5) continue;
      const q=p+rnd(0,25);
      if(q>s.to-30) continue;
      const col=pick(CAR_COLORS);
      if(s.axis==='v') solids.push({x:s.c-16,y:q,w:32,h:60,kind:'parked',axis:'v',c:col});
      else solids.push({x:q,y:s.c-16,w:60,h:32,kind:'parked',axis:'h',c:col});
    }
  }
}

// Carro em movimento numa faixa de uma rua
function spawnCar(){
  const axis=Math.random()<0.5?'h':'v';
  const road=pick(axis==='h'?hroads:vroads);
  const dir=Math.random()<0.5?1:-1;
  const speed=rnd(70,120);
  cars.push({
    axis, road, dir,
    lane:road[axis==='h'?'y':'x']+LANE[dir>0?0:1],
    pos:rnd(0,axis==='h'?WW:WH),
    speed, v:speed*0.8, color:pick(CAR_COLORS)
  });
}

// Ponto livre na calçada, nos pátios ou no meio-fio (nunca na pista)
function onWalkable(x,y){
  for(const b of blocks) if(x>b.x && x<b.x+b.w && y>b.y && y<b.y+b.h) return true;
  for(const v of vroads) if((x>v.x && x<v.x+SIDEWALK)||(x>v.x+ROAD-SIDEWALK && x<v.x+ROAD)) return true;
  for(const h of hroads) if((y>h.y && y<h.y+SIDEWALK)||(y>h.y+ROAD-SIDEWALK && y<h.y+ROAD)) return true;
  return false;
}
function walkableSpawn(far){
  for(let t=0;t<300;t++){
    const x=rnd(20,WW-20), y=rnd(20,WH-20);
    if(!onWalkable(x,y)) continue;
    if(far && Math.hypot(x-far.x,y-far.y)<far.minDist) continue;
    if(!blockedAt(x,y,11)) return {x,y};
  }
  return null;
}
function makePerson(musician,pos){
  return {
    kind:musician?'musician':'person', x:pos.x, y:pos.y, r:11,
    state:'idle', speed:90, wt:rnd(0,2), vx:0, vy:0, walk:0, facing:pick([-1,1]), held:0,
    leftT:0, dead:false,
    shirt:pick(SHIRTS), hair:pick(HAIRS), skin:pick(SKINS), hat:pick(HATS),
    partyHat:Math.random()<0.3, inst:musician?pick(MUSIC):null
  };
}
function spawnCrowd(musician,far){
  const pos=walkableSpawn(far);
  if(pos) (musician?musicians:people).push(makePerson(musician,pos));
}

function resetGame(){
  buildCity();
  // começa na esquina do primeiro cruzamento
  player={x:vroads[1].x+20,y:hroads[1].y+20,r:12,facing:1,walk:0,playing:false,stun:0,slowT:0,holeCD:0,hat:'#2e7d32',shirt:'#ffd54f'};
  people=[]; musicians=[]; police=[]; notes=[]; texts=[];
  for(let i=0;i<184;i++) spawnCrowd(false,{x:player.x,y:player.y,minDist:260});
  for(let i=0;i<65;i++) spawnCrowd(true,{x:player.x,y:player.y,minDist:260});
  pickups=[]; mdT=0; arregoT=0; pickupTimer=0; curM=0; vendors=[]; vendorTimer=0;
  for(let i=0;i<BEER_TARGET;i++) spawnPickup('beer');
  for(let i=0;i<MD_TARGET;i++) spawnPickup('md');
  for(let i=0;i<ARREGO_TARGET;i++) spawnPickup('arrego');
  elapsed=0; score=0; peak=0; loud=0; policeTimer=10; leaveTimer=0; spawnTimer=3; noteT=0;
}
