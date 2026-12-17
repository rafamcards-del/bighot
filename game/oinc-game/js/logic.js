"use strict";
// Lógica do jogo: jogador, carros, multidão, polícia, barulho e tempo

function addText(x,y,t){ texts.push({x,y,t,life:1.4}); }


function updatePlayer(dt){
  const playing=!!keys['Space'];
  player.playing=playing;
  if(player.stun>0) player.stun-=dt;
  if(player.slowT>0) player.slowT-=dt;
  if(player.holeCD>0) player.holeCD-=dt;
  let ax=0, ay=0;
  if(keys['ArrowLeft']||keys['KeyA']) ax-=1;
  if(keys['ArrowRight']||keys['KeyD']) ax+=1;
  if(keys['ArrowUp']||keys['KeyW']) ay-=1;
  if(keys['ArrowDown']||keys['KeyS']) ay+=1;
  const moving=ax||ay;
  if(ax&&ay){ ax*=0.707; ay*=0.707; }
  let sp=PLAYER_SPEED*(playing?0.8:1)*speedMult();
  if(player.stun>0) sp*=0.25;
  if(player.slowT>0) sp*=0.4;
  player.curSpeed=sp;
  moveEnt(player,ax*sp*dt,ay*sp*dt);
  if(ax) player.facing=ax>0?1:-1;
  player.walk=moving?player.walk+dt*10:0;
  // polícia bloqueia o caminho
  for(const p of police){
    const d=Math.hypot(player.x-p.x,player.y-p.y);
    if(d<22 && d>0.01){ const k=22-d; player.x+=(player.x-p.x)/d*k; player.y+=(player.y-p.y)/d*k; }
  }
  // bueiro sem tampa
  if(player.holeCD<=0){
    for(const h of holes){
      if(Math.hypot(player.x-h.x,player.y-h.y)<h.r-4){
        player.stun=1.2; player.holeCD=3; loseFollowers(2); playHole();
        addText(player.x,player.y-60,'Caiu no bueiro!');
        break;
      }
    }
  }
}

// Semáforo: true se o cruzamento está vermelho para o eixo do carro
function isRed(cr,axis){
  const greenH=((elapsed+cr.off)%TL_PERIOD)<TL_PERIOD/2;
  return axis==='h' ? !greenH : greenH;
}

// Carros nunca atropelam nem empurram: eles param atrás de pessoas, carros e do semáforo
function updateCars(dt){
  const walkers=[player,...people,...musicians,...police,...vendors];
  for(const c of cars){
    const len=c.axis==='h'?WW:WH;
    let target=c.speed;
    // semáforo na próxima esquina
    for(const cr of crossings){
      if(c.axis==='h'?cr.hj!==c.road.j:cr.vi!==c.road.i) continue;
      const edge=c.axis==='h'?vroads[cr.vi].x:hroads[cr.hj].y;
      const sl=c.dir>0?edge-8:edge+ROAD+8;
      const dist=(sl-c.pos)*c.dir;
      if(dist>0 && dist<70 && isRed(cr,c.axis)) target=0;
    }
    // carro logo à frente na mesma faixa (fila)
    for(const o of cars){
      if(o===c || o.axis!==c.axis || o.road!==c.road || o.dir!==c.dir || o.lane!==c.lane) continue;
      const gap=(o.pos-c.pos)*c.dir-62;
      if(gap>0 && gap<50){ target=Math.min(target,o.v); if(gap<14) target=0; }
    }
    // pessoas, músicos, polícia e jogador na faixa à frente
    for(const w of walkers){
      if(w.dead || w.state==='left') continue;
      const lat=c.axis==='h'?w.y:w.x, ahead=c.axis==='h'?w.x:w.y;
      if(Math.abs(lat-c.lane)<24){
        const d=(ahead-c.pos)*c.dir;
        if(d>-20 && d<50) target=0;
      }
    }
    c.v+=(target-c.v)*Math.min(1,dt*4);
    if(c.v<0) c.v=0;
    c.pos+=c.dir*c.v*dt;
    if(c.pos>len+120) c.pos=-120; else if(c.pos<-120) c.pos=len+120;
  }
}

function makeLeave(p){
  const d=Math.hypot(p.x-player.x,p.y-player.y)||1;
  p.state='left'; p.leftT=4;
  p.vx=(p.x-player.x)/d*70; p.vy=(p.y-player.y)/d*70;
  addText(p.x,p.y-40,'Tchau!');
}
function loseFollowers(n){
  const fol=people.filter(p=>p.state==='follow');
  for(let i=0;i<n && fol.length;i++){
    const k=Math.floor(Math.random()*fol.length);
    makeLeave(fol.splice(k,1)[0]);
  }
}

// Pessoas e músicos: seguem se o jogador estiver tocando e perto; param se ficarem longe
function updateCrowd(list,dt){
  const playing=player.playing;
  for(const p of list){
    if(p.dead) continue;
    if(p.state==='left'){
      moveEnt(p,p.vx*dt,p.vy*dt); p.walk+=dt*10;
      p.leftT-=dt; if(p.leftT<=0) p.dead=true;
      continue;
    }
    if(p.state==='held'){
      p.held-=dt; if(p.held<=0) p.state='stop';
      continue;
    }
    const d=Math.hypot(player.x-p.x,player.y-p.y);
    if(p.state==='follow'){
      if(!playing || d>loseRange()){ p.state='stop'; p.walk=0; continue; }
      // segue o porco a 95% da velocidade dele, parando a uma pequena distância
      if(d>34){
        const step=Math.min(d-34,player.curSpeed*0.95*dt);
        moveEnt(p,(player.x-p.x)/d*step,(player.y-p.y)/d*step);
        p.walk+=dt*9; p.facing=player.x>p.x?1:-1;
      } else p.walk=0;
    } else {
      if(p.noRecruit>0) p.noRecruit-=dt;
      if(playing && d<followRange() && !(p.noRecruit>0)){
        p.state='follow'; p.speed=rnd(80,100);
        addText(p.x,p.y-42,'♪');
        playJoin();
        continue;
      }
      if(p.state==='idle'){
        p.wt-=dt;
        if(p.wt<=0){ p.wt=rnd(1.5,3.5); const a=rnd(0,6.28), s=rnd(0,12); p.vx=Math.cos(a)*s; p.vy=Math.sin(a)*s; }
        moveEnt(p,p.vx*dt,p.vy*dt);
        if(Math.abs(p.vx)>0.5) p.facing=p.vx>0?1:-1;
        p.walk=Math.hypot(p.vx,p.vy)>1?p.walk+dt*6:0;
      }
    }
  }
}

// Separação simples para a multidão não ficar sobreposta
function separate(){
  const all=[...people,...musicians].filter(p=>!p.dead && p.state!=='left');
  for(let i=0;i<all.length;i++){
    const a=all[i];
    for(let j=i+1;j<all.length;j++){
      const b=all[j];
      const dx=b.x-a.x, dy=b.y-a.y, d2=dx*dx+dy*dy;
      if(d2<300 && d2>0.01){
        const d=Math.sqrt(d2), k=(17.3-d)*0.5;
        moveEnt(a,-dx/d*k,-dy/d*k); moveEnt(b,dx/d*k,dy/d*k);
      }
    }
  }
}

function counts(){
  const F=people.filter(p=>p.state==='follow').length;
  const M=musicians.filter(m=>m.state==='follow').length;
  return {F,M,total:F+M};
}

// Cada 4 pessoas precisam de 1 músico (com pequena folga); senão alguém vai embora
function leaveLogic(dt,F,M){
  if(F>M*MUSIC_RATIO+2){
    leaveTimer+=dt;
    if(leaveTimer>=1.5){ leaveTimer=0; loseFollowers(1); }
  } else leaveTimer=0;
}

function spawnPolice(){
  const a=Math.random()*6.28;
  const x=clamp(player.x+Math.cos(a)*460,30,WW-30);
  const y=clamp(player.y+Math.sin(a)*300,30,WH-30);
  police.push({x,y,r:12,speed:95,life:POLICE_LIFE,walk:0,facing:1});
  addText(player.x,player.y-70,'SIRENE!');
}
function updatePolice(dt){
  const all=[...people,...musicians];
  for(const p of police){
    p.life-=dt; p.walk+=dt*10;
    const d=Math.hypot(player.x-p.x,player.y-p.y)||1;
    p.facing=player.x>p.x?1:-1;
    if(d>24) moveEnt(p,(player.x-p.x)/d*p.speed*dt,(player.y-p.y)/d*p.speed*dt);
    if(d<40) player.slowT=0.3;
    // a polícia segura quem está seguindo
    for(const f of all){
      if(f.state==='follow' && Math.hypot(f.x-p.x,f.y-p.y)<34){
        f.state='held'; f.held=3; addText(f.x,f.y-40,'Preso!');
      }
    }
  }
  police=police.filter(p=>p.life>0);
}

// Volume: tocar sobe o medidor; com muita gente a polícia também aparece.
// Nada de polícia nos primeiros segundos.
function updateNoise(dt,F){
  loud=clamp(loud+(player.playing?(6+F*0.5):-14)*dt,0,100);
  policeTimer-=dt;
  if(elapsed>=POLICE_DELAY && arregoT<=0 && police.length<POLICE_MAX &&
     (loud>=100 || (F>=16 && policeTimer<=0))){
    spawnPolice(); loud=55; policeTimer=30;
  }
}

function updateSpawns(dt){
  spawnTimer-=dt;
  if(spawnTimer<=0){
    spawnTimer=3;
    if(people.filter(p=>p.state==='idle').length<140) spawnCrowd(false,{x:player.x,y:player.y,minDist:450});
    if(musicians.filter(m=>m.state==='idle').length<43) spawnCrowd(true,{x:player.x,y:player.y,minDist:450});
  }
  people=people.filter(p=>!p.dead); musicians=musicians.filter(m=>!m.dead);
}

function updateFX(dt){
  if(player.playing){
    noteT-=dt;
    if(noteT<=0){ noteT=0.35; notes.push({x:player.x+player.facing*12,y:player.y-58,vy:-40,life:1.2,ch:pick(['♪','♫','♩'])}); }
  }
  for(const n of notes){ n.y+=n.vy*dt; n.x+=10*dt; n.life-=dt; }
  notes=notes.filter(n=>n.life>0);
  for(const t of texts){ t.y-=25*dt; t.life-=dt; }
  texts=texts.filter(t=>t.life>0);
}

function update(dt){
  elapsed+=dt;
  if(elapsed>=GAME_TIME){ elapsed=GAME_TIME; endGame(); return; }
  updatePlayer(dt);
  updateCars(dt);
  updateCrowd(people,dt);
  updateCrowd(musicians,dt);
  separate();
  const {F,M,total}=counts();
  curM=M;
  updateVendors(dt,total);
  leaveLogic(dt,F,M);
  updatePolice(dt);
  updatePickups(dt);
  updateNoise(dt,F);
  score+=total*dt; peak=Math.max(peak,total);
  updateSpawns(dt);
  updateFX(dt);
  audioUpdate(dt,player.playing,M,police.length,speedMult());
  cam.x=clamp(player.x-VW/2,0,WW-VW);
  cam.y=clamp(player.y-VH/2,0,WH-VH);
}

function endGame(){
  state='over';
  bestScore=Math.max(bestScore,Math.floor(score));
  audioStop();
}

// ---------- ITENS ESPECIAIS ----------
function speedMult(){ return mdT>0?MD_MULT:1; }
// Alcance de atração cresce com os músicos seguindo; a cerveja multiplica. Perda = 2,5x o alcance.
function followRange(){ return Math.min(FOLLOW_RANGE+curM*RANGE_PER_MUSICIAN,RANGE_MAX); }
function loseRange(){ return followRange()*(LOSE_RANGE/FOLLOW_RANGE); }

function spawnPickup(kind){
  const pos=walkableSpawn({x:player.x,y:player.y,minDist:200});
  if(pos) pickups.push({kind,x:pos.x,y:pos.y});
}
function updatePickups(dt){
  mdT=Math.max(0,mdT-dt); arregoT=Math.max(0,arregoT-dt);
  pickupTimer-=dt;
  if(pickupTimer<=0){
    pickupTimer=8;
    if(pickups.filter(p=>p.kind==='beer').length<BEER_TARGET) spawnPickup('beer');
    if(pickups.filter(p=>p.kind==='md').length<MD_TARGET) spawnPickup('md');
    if(pickups.filter(p=>p.kind==='arrego').length<ARREGO_TARGET) spawnPickup('arrego');
  }
  for(const it of pickups){
    if(Math.hypot(player.x-it.x,player.y-it.y)<PICKUP_RANGE){
      it.dead=true;
      if(it.kind==='beer'){ elapsed=Math.max(0,elapsed-BEER_BONUS); addText(player.x,player.y-60,'Cerveja! +10 segundos'); }
      else if(it.kind==='md'){ mdT=MD_TIME; addText(player.x,player.y-60,'MD! Velocidade dobrada'); }
      else { arregoT=ARREGO_TIME; police=[]; addText(player.x,player.y-60,'Arrego! Polícia sumiu'); }
    }
  }
  pickups=pickups.filter(p=>!p.dead);
}

// ---------- AMBULANTES ----------
// Aparecem na medida do grupo (1 para cada VENDOR_PER seguidores).
// Só perseguem o porco enquanto ele toca, andando na metade da velocidade dele,
// empurrando quem estiver no caminho. Ao chegar perto, entram no grupo (+20 s) e ficam.
function spawnVendor(){
  const pos=walkableSpawn({x:player.x,y:player.y,minDist:350});
  if(pos) vendors.push({x:pos.x,y:pos.y,r:11,kind:'vendor',state:'chase',walk:0,facing:1,shirt:pick(['#ffffff','#ffeb3b','#26c6da']),skin:pick(SKINS),tray:pick(['#ffd23f','#76ff03','#ff4081'])});
}
// Empurra pessoas e músicos perto do ambulante; só pessoas comuns desistem de seguir
function pushPeople(v,dt){
  for(const f of [...people,...musicians]){
    if(f.dead || f.state==='left') continue;
    const dx=f.x-v.x, dy=f.y-v.y, dd=Math.hypot(dx,dy);
    if(dd<44 && dd>0.01){
      const k=(44-dd)*0.25;
      moveEnt(f,dx/dd*k,dy/dd*k);
      if(f.state==='follow' && f.kind==='person'){
        f.annoy=(f.annoy||0)+dt;
        if(f.annoy>1.2){
          f.state='stop'; f.annoy=0; f.noRecruit=5;
          addText(f.x,f.y-42,'Desistiu!');
        }
      }
    }
  }
}
function updateVendors(dt,total){
  const playing=player.playing;
  const cap=Math.min(VENDOR_MAX,Math.floor(total/VENDOR_PER));
  vendorTimer-=dt;
  if(vendorTimer<=0){ vendorTimer=3; if(vendors.length<cap) spawnVendor(); }
  const vSpeed=player.curSpeed*0.5;                 // metade da velocidade do porco
  for(const v of vendors){
    const d=Math.hypot(player.x-v.x,player.y-v.y)||1;
    if(v.state==='chase'){
      if(!playing){ v.walk=0; continue; }          // só persegue tocando
      if(d<40){
        v.state='joined'; v.walk=0;
        elapsed=Math.max(0,elapsed-VENDOR_BONUS);
        addText(v.x,v.y-50,'Ambulante! +20 segundos');
        continue;
      }
      const step=Math.min(d,vSpeed*dt);
      moveEnt(v,(player.x-v.x)/d*step,(player.y-v.y)/d*step);
      v.walk+=dt*8; v.facing=player.x>v.x?1:-1;
      pushPeople(v,dt);
    } else {
      // já no grupo: acompanha o porco enquanto ele toca, sem sumir
      if(playing && d>34){
        const step=Math.min(d-34,vSpeed*dt);
        moveEnt(v,(player.x-v.x)/d*step,(player.y-v.y)/d*step);
        v.walk+=dt*8; v.facing=player.x>v.x?1:-1;
      } else v.walk=0;
      pushPeople(v,dt);                              // continua empurrando quem está por perto
    }
  }
}
