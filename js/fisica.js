const DIST=400;
function specs(id,p){const m=MOTOS[id];return{...m,vmax:m.kmh/3.6*(1+.03*p.motor+.02*p.cambio),ac:m.ac*(1+.08*p.motor+.03*p.prep)*(1+(120-m.peso)*.0006),est:m.est*(1+.08*p.prep),cambio:p.cambio}}
class Piloto{
 constructor(sp,auto){this.s=sp;this.auto=auto;this.d=0;this.v=0;this.g=0;this.rpm=.15;this.ang=0;this.va=0;this.boost=0;this.pen=0;this.tempo=null;this.msg='';this.emb=false}
 topo(g=this.g){return this.s.vmax*Math.pow((g+1)/this.s.g,.7)}
 troca(n){const g=this.g+n;if(g<0||g>=this.s.g)return;
  if(n>0){if(!this.auto&&this.rpm>.78&&this.rpm<.95){this.boost=.9+.15*this.s.cambio;this.msg='TROCA PERFEITA!'}else if(this.rpm<.62){this.v*=.93;this.msg='Trocou cedo demais'}else this.msg='Boa troca'}
  else if(this.v>this.topo(g)*1.05){this.v*=.85;this.msg='Redução errada!'}
  this.g=g;Audio2.tom(140,.07,'square',.25)}
 livre(dt,ac){this.tg=(this.tg||0)+dt;this.rpm+=((ac?.74+.2*Math.sin(this.tg*4):.15)-this.rpm)*Math.min(1,dt*8)}
 passo(dt,i){if(this.pen>0){this.pen-=dt;i={}}
  const soltou=this.emb&&!i.emb;this.emb=!!i.emb;
  if(soltou&&this.v<2&&i.ac){if(this.rpm>.55&&this.rpm<.82){this.boost=1.2;this.msg='LARGADA PERFEITA!'}else if(this.rpm>=.82){this.va+=90;this.msg='Segura a frente!'}}
  if(i.emb)this.livre(dt,i.ac);
  else{const r=this.v/this.topo();this.rpm=Math.max(i.ac?.35-this.g*.05:.15,Math.min(1,r));
   if(i.ac&&r<1){const curva=.55+.55*Math.sin(Math.PI*Math.min(1,this.rpm*.85));this.v+=this.s.ac*curva*(1-this.g*.13)*(this.boost>0?1.3:1)*(this.ang>8&&this.ang<35?1.07:1)*dt}
   else this.v-=(r>1.02?6:1.2)*dt}
  if(i.freio)this.v-=12*dt;
  this.v=Math.max(0,this.v-this.v*this.v*.0004*dt);this.boost-=dt;
  // empinada: torque e botão levantam, gravidade e freio abaixam
  let f=-110*this.s.est;if(i.ac&&!i.emb&&this.g<2)f+=(this.g?55:90)*this.s.emp;if(i.emp&&i.ac&&!i.emb)f+=130*this.s.emp;if(i.freio)f-=150;
  this.va=(this.va+f*dt)*(1-1.5*dt);this.ang=Math.max(0,this.ang+this.va*dt);if(!this.ang)this.va=Math.max(0,this.va);
  if(this.ang>52){this.ang=0;this.va=0;this.v*=.45;this.msg='Empinou demais!'}
  if(this.auto&&!i.emb&&this.rpm>.88&&this.g<this.s.g-1)this.troca(1);
  if(this.auto&&this.g>0&&this.v<this.topo(this.g-1)*.6)this.g--;
  this.d+=this.v*dt}
}
class Bot{
 constructor(sp,niv){this.n=NIVEIS[niv];this.p=new Piloto({...sp,ac:sp.ac*this.n.f,vmax:sp.vmax*(.94+niv*.035)},false);this.reac=this.n.reac*(.7+Math.random()*.6);this.alvo()}
 alvo(){this.ponto=Math.min(.97,.87+(Math.random()*2-1)*this.n.erro*1.6)}
 passo(dt,t){this.p.passo(dt,{ac:t>this.reac});if(this.p.rpm>this.ponto&&this.p.g<this.p.s.g-1){this.p.troca(1);this.alvo()}}
}
