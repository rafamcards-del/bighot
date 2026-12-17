"use strict";
// Som procedural com Web Audio API (sem arquivos de áudio)
let AC=null, master=null, noiseBuf=null, muted=false;
let trumpetT=0, melodyIdx=0, beatT=0, beatN=0, joinT=0;
let sirenOsc=null, sirenLfo=null, sirenGain=null;
const MELODY=[72,72,74,76,72,79,76,72, 69,71,72,74,76,72,69,67];  // fanfarra em dó maior
const STEP=0.28;                                                    // segundos por nota

const midiHz=m=>440*Math.pow(2,(m-69)/12);

// Chamado no primeiro ENTER (gesto do usuário exigido pelos navegadores)
function audioInit(){
  if(AC){ if(AC.state==='suspended') AC.resume(); return; }
  const Ctx=window.AudioContext||window.webkitAudioContext;
  if(!Ctx) return;
  AC=new Ctx();
  master=AC.createGain(); master.gain.value=muted?0:0.6; master.connect(AC.destination);
  noiseBuf=AC.createBuffer(1,Math.floor(AC.sampleRate*0.5),AC.sampleRate);
  const d=noiseBuf.getChannelData(0);
  for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
}
function toggleMute(){
  muted=!muted;
  if(master) master.gain.value=muted?0:0.6;
}
function noiseSrc(dur){
  const s=AC.createBufferSource(); s.buffer=noiseBuf;
  s.start(AC.currentTime,Math.random()*0.3,dur); return s;
}

// Trompete: sawtooth + square levemente desafinado, com filtro passa-baixas
function playTrumpet(midi,dur){
  const t=AC.currentTime;
  const o1=AC.createOscillator(), o2=AC.createOscillator(), f=AC.createBiquadFilter(), g=AC.createGain(), g2=AC.createGain();
  o1.type='sawtooth'; o1.frequency.value=midiHz(midi);
  o2.type='square';   o2.frequency.value=midiHz(midi)*1.004;
  g2.gain.value=0.35;
  f.type='lowpass'; f.Q.value=3;
  f.frequency.setValueAtTime(1200,t); f.frequency.linearRampToValueAtTime(3000,t+0.07);
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(0.18,t+0.03);
  g.gain.setValueAtTime(0.16,t+dur*0.75);
  g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o1.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(master);
  o1.start(t); o2.start(t); o1.stop(t+dur+0.05); o2.stop(t+dur+0.05);
}

// Bateria dos músicos
function playKick(v){
  const t=AC.currentTime, o=AC.createOscillator(), g=AC.createGain();
  o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(45,t+0.15);
  g.gain.setValueAtTime(0.9*v,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.25);
  o.connect(g); g.connect(master); o.start(t); o.stop(t+0.26);
}
function playSnare(v){
  const t=AC.currentTime, n=noiseSrc(0.2), f=AC.createBiquadFilter(), g=AC.createGain();
  f.type='bandpass'; f.frequency.value=1800;
  g.gain.setValueAtTime(0.5*v,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.18);
  n.connect(f); f.connect(g); g.connect(master);
}
function playHat(v){
  const t=AC.currentTime, n=noiseSrc(0.06), f=AC.createBiquadFilter(), g=AC.createGain();
  f.type='highpass'; f.frequency.value=7000;
  g.gain.setValueAtTime(0.15*v,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.05);
  n.connect(f); f.connect(g); g.connect(master);
}
function playDrumStep(n,v){
  if(n%4===0) playKick(v);
  if(n%4===2) playSnare(v);
  playHat(v*0.6);
}

// Efeitos
function playJoin(){
  if(!AC || joinT>0) return;
  joinT=0.12;
  const t=AC.currentTime, o=AC.createOscillator(), g=AC.createGain();
  o.type='triangle'; o.frequency.setValueAtTime(700,t); o.frequency.exponentialRampToValueAtTime(1300,t+0.08);
  g.gain.setValueAtTime(0.2,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.12);
  o.connect(g); g.connect(master); o.start(t); o.stop(t+0.13);
}
function playHole(){
  if(!AC) return;
  const t=AC.currentTime, o=AC.createOscillator(), g=AC.createGain();
  o.frequency.setValueAtTime(200,t); o.frequency.exponentialRampToValueAtTime(60,t+0.4);
  g.gain.setValueAtTime(0.6,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.45);
  o.connect(g); g.connect(master); o.start(t); o.stop(t+0.46);
}

// Sirene da polícia: onda dente-de-serra com modulação lenta da frequência
function setSiren(on){
  if(!AC) return;
  const t=AC.currentTime;
  if(on && !sirenOsc){
    sirenOsc=AC.createOscillator(); sirenOsc.type='sawtooth'; sirenOsc.frequency.value=800;
    sirenLfo=AC.createOscillator(); sirenLfo.type='sine'; sirenLfo.frequency.value=0.6;
    const lfoGain=AC.createGain(); lfoGain.gain.value=350;
    sirenLfo.connect(lfoGain); lfoGain.connect(sirenOsc.frequency);
    const lp=AC.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1500;
    sirenGain=AC.createGain(); sirenGain.gain.setValueAtTime(0,t); sirenGain.gain.linearRampToValueAtTime(0.07,t+0.3);
    sirenOsc.connect(lp); lp.connect(sirenGain); sirenGain.connect(master);
    sirenOsc.start(t); sirenLfo.start(t);
  } else if(!on && sirenOsc){
    sirenGain.gain.linearRampToValueAtTime(0,t+0.2);
    const o=sirenOsc, l=sirenLfo;
    setTimeout(()=>{ try{ o.stop(); l.stop(); }catch(e){} },250);
    sirenOsc=null; sirenLfo=null; sirenGain=null;
  }
}
function audioStop(){ setSiren(false); }

// Chamado a cada frame durante a partida
function audioUpdate(dt,playing,M,policeN,tempo=1){
  if(!AC) return;
  joinT=Math.max(0,joinT-dt);
  if(playing){
    trumpetT-=dt;
    if(trumpetT<=0){ trumpetT=STEP/tempo; playTrumpet(MELODY[melodyIdx%MELODY.length],STEP/tempo*0.9); melodyIdx++; }
  } else trumpetT=0;
  if(playing && M>0){
    beatT-=dt;
    if(beatT<=0){ beatT=STEP/tempo; playDrumStep(beatN,Math.min(1,0.4+M*0.15)); beatN++; }
  } else beatT=0;
  setSiren(policeN>0);
}
