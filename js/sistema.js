const CHAVE='arrancadaBR.v1';
const NOVO=()=>({grana:500,atual:0,motos:{0:{cor:0,roda:0,esc:0,motor:0,cambio:0,prep:0}},som:true,vol:.5,auto:true,titulos:0});
let S=NOVO();
try{S=Object.assign(S,JSON.parse(localStorage.getItem(CHAVE)))}catch(e){}
const salvar=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(S))}catch(e){}};
const Audio2={c:null,
 liga(){try{this.c=this.c||new (window.AudioContext||window.webkitAudioContext)();this.c.resume()}catch(e){}},
 tom(f,d=.1,tipo='square',v=.3,atraso=0){if(!this.c||!S.som)return;const t=this.c.currentTime+atraso,o=this.c.createOscillator(),g=this.c.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(v*S.vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(this.c.destination);o.start(t);o.stop(t+d)},
 motor(){if(!this.c)return null;const o=this.c.createOscillator(),f=this.c.createBiquadFilter(),g=this.c.createGain();o.type='sawtooth';f.frequency.value=700;g.gain.value=0;o.connect(f).connect(g).connect(this.c.destination);o.start();
  return{set:(r,a)=>{o.frequency.value=38+r*150;g.gain.value=S.som?S.vol*(a?.16:.08):0},fim:()=>{try{o.stop()}catch(e){}}}},
 vitoria(){[523,659,784,1046].forEach((f,i)=>this.tom(f,.18,'square',.3,i*.13))},
 derrota(){[392,330,262].forEach((f,i)=>this.tom(f,.3,'triangle',.4,i*.2))}};
