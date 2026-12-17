"use strict";
// Configuração, constantes e estado global
const cv=document.getElementById('c'), ctx=cv.getContext('2d');
const VW=960, VH=540, GAME_TIME=180;
let WW=2400, WH=1400;                 // tamanho do mundo (definido pelo gerador de cidade)
const FOLLOW_RANGE=120, LOSE_RANGE=300, MUSIC_RATIO=4, PLAYER_SPEED=170;
const POLICE_DELAY=20, POLICE_LIFE=8, POLICE_MAX=2;
const MD_TIME=10;                    // MD dura 10 segundos
const MD_MULT=2;                      // MD: velocidade x2
const BEER_BONUS=10;                  // cerveja: +10 segundos no relógio
const BEER_TARGET=5, MD_TARGET=3, PICKUP_RANGE=28;
const ARREGO_TIME=8, ARREGO_TARGET=2;   // arrego: some com a polícia por 8 segundos
const RANGE_PER_MUSICIAN=6, RANGE_MAX=400; // alcance cresce com os músicos seguindo (até 400 px)
const VENDOR_PER=18, VENDOR_MAX=12;   // 1 ambulante para cada 18 seguidores (até 12)
const VENDOR_BONUS=20;                // cada ambulante que entra no grupo: +20 segundos
const BW=110, BD=80;                  // prédio: 110 de passo por fachada (4 ou 7 por lado), 80 de profundidade
const ROAD=400, SIDEWALK=120;         // rua: calçada 120 (2 quadrados) | vaga 40 | pista 80 | vaga 40 | calçada 120
const LANE=[180,220];                 // centros das faixas de tráfego dentro da rua
const PARK=[140,260];
const FLOOR_H=48;                    // altura visual de cada andar dos prédios                  // centros das vagas de estacionamento dentro da rua
const TL_PERIOD=10;                   // semáforo: 5s verde / 5s vermelho (com defasagem por cruzamento)
const CITY_COLS=3, CITY_ROWS=3;
const FACADES=['#c8704a','#5f8fb5','#d9b44a','#8c6bb0','#6aa36a'];   // cores da primeira versão
const CAR_COLORS=['#d33','#3a6fd8','#eee','#2a9d4a','#f0a020','#8e44ad'];
const SHIRTS=['#e53935','#8e24aa','#1e88e5','#43a047','#fdd835','#ff7043','#00acc1','#ec407a'];
const HAIRS=['#3b2a1a','#d9a441','#222222','#7a4b2a','#c0392b'];
const SKINS=['#f1c27d','#e0ac69','#8d5524','#c68642','#ffdbac'];
const MUSIC=['trompete','sax','caixa','surdo','bumbo','tuba'];
const HATS=['#ffd700','#ff4081','#00e5ff','#76ff03','#ff6d00'];
const PIG='#f4a6b8', PIG_D='#e0839a';

const keys={};
let state='menu', cam={x:0,y:0}, lastT=0, bestScore=0;
let player, people=[], musicians=[], cars=[], police=[], solids=[], holes=[], notes=[], texts=[], confetti=[], trees=[];
let vroads=[], hroads=[], blocks=[], crossings=[];
let pickups=[], mdT=0, arregoT=0, pickupTimer=0, curM=0, vendors=[], vendorTimer=0;
let elapsed=0, score=0, peak=0, loud=0, policeTimer=0, leaveTimer=0, spawnTimer=0, noteT=0;

const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
