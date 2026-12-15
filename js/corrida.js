class Corrida extends Phaser.Scene{constructor(){super('Corrida')}
 create(d){this.input.enabled=true;this.cameras.main.fadeIn(180);this.d=d;const camp=d.camp!=null,niv=camp?d.camp:d.nivel||0,ci=camp?[0,1,3,5][d.camp]:this.registry.get('cen')||0,c=CENARIOS[ci];
  fundo(this,ci);this.cameras.main.setBackgroundColor(c.ceu);
  this.longe=this.add.tileSprite(0,190,320,60,'longe'+ci).setOrigin(0,1).setScale(2);this.perto=this.add.tileSprite(0,215,320,60,'perto'+ci).setOrigin(0,1).setScale(2);
  this.add.rectangle(320,290,640,150,c.chao);this.add.rectangle(320,273,640,3,0xf4f4f4);
  this.faixas=[...Array(9)].map((_,i)=>this.add.rectangle(i*80,348,36,4,0xf2b705));
  this.largada=this.add.rectangle(245,290,6,150,0xffffff);this.chegada=this.add.container(-99,290,[...Array(30)].map((_,i)=>this.add.rectangle(i%2*8,-72+(i>>1)*10+(i%2)*0,8,10,(i+(i>>1))%2?0x111111:0xffffff)));
  const p=S.motos[S.atual];this.eu=new Piloto(specs(S.atual,p),S.auto);
  const rid=camp?[1,3,4,5][d.camp]:Math.min(5,Math.max(0,S.atual+(niv>1?1:0)));
  this.bot=d.treino?null:new Bot(specs(rid,{motor:0,cambio:0,prep:0}),niv);
  if(this.bot)this.mr=desenhaMoto(this,200,268,rid,{cor:1,roda:0,esc:1},2,1.7);
  this.me=desenhaMoto(this,200,342,S.atual,p,1,1.9);
  this.po=this.add.particles(0,0,roda(this,0),{lifespan:350,speedX:{min:-120,max:-40},speedY:{min:-30,max:0},scale:{start:.25,end:0},alpha:.5,tint:0xc8b89a,emitting:false});
  this.hud=txt(this,320,24,'',17);this.hud2=txt(this,320,48,'',13);this.aviso=txt(this,320,105,camp?`Etapa ${d.camp+1}/4: ${NIVEIS[niv].n}`:c.n,22,'#f2b705');
  this.add.rectangle(320,70,204,12,0x14121f);this.barra=this.add.rectangle(220,70,1,8,0x16a34a).setOrigin(0,.5);
  this.luz=[0,1,2].map(i=>this.add.circle(580,30+i*26,11,0x333340).setStrokeStyle(2,0));
  this.queimou=false;if(this.input.manager.pointersTotal<5)this.input.addPointer(3);
  const bt=(k,x,y,t,w,teclas)=>{this.add.rectangle(x,y,w,48,0x14121f,.6).setStrokeStyle(2,0xf2b705);txt(this,x,y,t,13);return{k,r:new Phaser.Geom.Rectangle(x-w/2,y-24,w,48),t:teclas.map(n=>this.input.keyboard.addKey(n))}};
  this.bts=[bt('freio',44,330,'FREIO',76,['S','DOWN']),bt('emb',126,330,'EMBR.',76,['C','SHIFT']),bt('emp',420,330,'EMPINA',76,['SPACE']),bt('ac',580,324,'ACELERA',104,['W','UP']),
   ...(S.auto?[]:[bt('menos',44,274,'MARCHA -',76,['Q','LEFT']),bt('mais',580,268,'MARCHA +',104,['E','RIGHT'])])];
  botao(this,40,24,'Sair',()=>ir(this,'Menu'),64,28,0x9b2335);
  this.t=-3.6;this.fase=0;this.ant={};this.fim=false;this.som=Audio2.motor();this.events.once('shutdown',()=>this.som&&this.som.fim())}
 update(_,ms){if(this.fim)return;const dt=Math.min(ms,50)/1000,i={};
  for(const b of this.bts)i[b.k]=b.t.some(k=>k.isDown)||this.input.manager.pointers.some(p=>p.isDown&&b.r.contains(p.worldX,p.worldY));
  if(i.mais&&!this.ant.mais)this.eu.troca(1);if(i.menos&&!this.ant.menos)this.eu.troca(-1);this.ant=i;this.t+=dt;
  const fase=this.t>=0?3:this.t>-1.2?2:this.t>-2.6?1:0;
  if(fase!=this.fase){this.fase=fase;Audio2.tom(fase==3?880:440,.25);this.luz.forEach((l,n)=>l.fillColor=n==fase-1?[0xff3b30,0xffcc00,0x34c759][n]:0x333340)}
  if(this.t<0){if(i.ac&&!i.emb&&!this.queimou){this.queimou=true;this.eu.msg='QUEIMOU! +1s parado'}
    this.eu.emb=!!i.emb;this.eu.livre(dt,i.ac)}
  else{if(this.queimou){this.eu.pen=1;this.queimou=false}
   for(const x of[this.eu,this.bot&&this.bot.p]){if(!x)continue;if(x===this.eu)x.passo(dt,i);else this.bot.passo(dt,this.t);if(x.d>=DIST&&x.tempo==null)x.tempo=this.t-(x.d-DIST)/Math.max(x.v,1)}}
  const e=this.eu,anda=e.v*dt*14;
  this.longe.tilePositionX+=anda*.05;this.perto.tilePositionX+=anda*.25;this.faixas.forEach(f=>{f.x-=anda;if(f.x<-40)f.x+=720});
  this.largada.x=245-e.d*14;this.chegada.x=245+(DIST-e.d)*14;
  this.me.rodas.forEach(r=>r.rotation+=anda/22);this.gira(this.me,200,342,e.ang,36);
  if(this.bot){const b=this.bot.p,x=Phaser.Math.Clamp(200+(b.d-e.d)*14,-90,730);this.mr.rodas.forEach(r=>r.rotation+=b.v*dt);this.gira(this.mr,x,268,b.ang,32)}
  if(i.ac&&e.v>3)this.po.emitParticleAt(150,338,1);
  this.som&&this.som.set(e.rpm,i.ac);
  this.hud.setText(`${Math.round(e.v*3.6)} km/h   marcha ${e.g+1}   ${Math.max(0,this.t).toFixed(2)} s`);
  this.hud2.setText(`${Math.min(DIST,Math.round(e.d))}/${DIST} m`+(this.bot?`   bot: ${Math.round(this.bot.p.v*3.6)} km/h, ${Math.min(DIST,Math.round(this.bot.p.d))} m`:''));
  this.barra.width=200*e.rpm;this.barra.fillColor=e.rpm>.95?0xff3b30:e.rpm>.78?0xf2b705:0x16a34a;
  if(e.msg){this.aviso.setText(e.msg);e.msg=''}
  if(e.tempo!=null)this.final()}
 gira(m,x,y,ang,dx){const a=-ang*Math.PI/180,oy=-20;m.rotation=a;m.x=x-dx+(dx*Math.cos(a)-oy*Math.sin(a));m.y=y+oy+(dx*Math.sin(a)+oy*Math.cos(a))}
 final(){this.fim=true;this.som&&this.som.fim();const d=this.d,camp=d.camp!=null,e=this.eu;let titulo='Treino concluído',sub=`Tempo: ${e.tempo.toFixed(3)} s`,prox;
  if(this.bot){const b=this.bot.p;
   // completa a volta do bot para comparar os tempos
   let t=this.t;while(b.tempo==null&&t<90){t+=.016;this.bot.passo(.016,t);if(b.d>=DIST)b.tempo=t}
   const v=e.tempo<=(b.tempo??999),niv=camp?d.camp:d.nivel,premio=v?NIVEIS[niv].premio*(camp?1.5:1):camp?0:60;
   S.grana+=premio;titulo=v?'Vitória!':'Derrota';sub+=`\nAdversário: ${(b.tempo??99).toFixed(3)} s\nPrêmio: R$ ${premio}`;v?Audio2.vitoria():Audio2.derrota();
   if(camp&&v){if(d.camp<3)prox={camp:d.camp+1};else{S.titulos++;S.grana+=2000;titulo='Campeão da Arrancada BR!';sub+='\nBônus: R$ 2000'}}
   salvar()}
  this.add.rectangle(320,180,380,240,0x14121f,.93).setStrokeStyle(4,0xf2b705);txt(this,320,95,titulo,30,'#f2b705');txt(this,320,165,sub,17);
  botao(this,230,265,prox?'Próxima etapa':'Correr de novo',()=>ir(this,'Corrida',prox||(camp?{camp:0}:d)),170);botao(this,420,265,'Menu',()=>ir(this,'Menu'),150,34,0x6a2c91)}
}
new Phaser.Game({type:Phaser.AUTO,parent:'jogo',width:640,height:360,pixelArt:true,scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH},scene:[Menu,Escolha,Garagem,Config,Creditos,Corrida]});
