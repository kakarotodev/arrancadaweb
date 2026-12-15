const txt=(s,x,y,t,tam=14,cor='#fff')=>s.add.text(x,y,t,{fontFamily:'Impact, "Arial Narrow", sans-serif',fontSize:tam+'px',color:cor,stroke:'#14121f',strokeThickness:4,align:'center'}).setOrigin(.5);
function botao(s,x,y,t,fn,w=190,h=34,cor=0x1f6f54){const r=s.add.rectangle(x,y,w,h,cor).setStrokeStyle(3,0xf2b705).setInteractive({useHandCursor:true});const l=txt(s,x,y,t,15);
 r.on('pointerover',()=>r.setScale(1.04)).on('pointerout',()=>r.setScale(1)).on('pointerup',()=>{Audio2.liga();Audio2.tom(660,.06);fn()});return[r,l]}
const ir=(s,k,d)=>{s.input.enabled=false;s.cameras.main.fadeOut(180);s.time.delayedCall(200,()=>s.scene.start(k,d))};
const base=(s,titulo)=>{s.input.enabled=true;s.cameras.main.setBackgroundColor('#1d1b33').fadeIn(180);if(titulo){txt(s,320,28,titulo,28,'#f2b705');botao(s,60,28,'Voltar',()=>ir(s,'Menu'),90,28,0x6a2c91)}};
class Menu extends Phaser.Scene{constructor(){super('Menu')}
 create(){base(this);fundo(this,5);this.f=this.add.tileSprite(0,300,320,60,'longe5').setOrigin(0,1).setScale(2);this.add.rectangle(320,332,640,66,0x33333d);
  this.m=[desenhaMoto(this,130,318,3,{cor:0,roda:1,esc:1},1),desenhaMoto(this,500,348,4,{cor:3,roda:2,esc:2},2)];
  txt(this,320,48,'ARRANCADA BR',46,'#f2b705').setAngle(-2);
  [['Jogar',()=>ir(this,'Escolha')],['Garagem',()=>ir(this,'Garagem')],['Campeonato',()=>ir(this,'Corrida',{camp:0})],['Configurações',()=>ir(this,'Config')],['Créditos',()=>ir(this,'Creditos')]].forEach(([t,f],i)=>botao(this,320,104+i*40,t,f))}
 update(t,d){this.f.tilePositionX+=d*.02;this.m.forEach((m,i)=>{m.rodas.forEach(r=>r.rotation+=d*.015);m.y=(i?348:318)+Math.sin(t/60+i)*.8})}}
class Escolha extends Phaser.Scene{constructor(){super('Escolha')}
 create(){base(this,'Escolha a corrida');NIVEIS.forEach((n,i)=>botao(this,200,90+i*48,`${n.n}  (R$ ${n.premio})`,()=>ir(this,'Corrida',{nivel:i}),240,38));
  botao(this,200,294,'Modo treino',()=>ir(this,'Corrida',{treino:true}),240,38,0x1565c0);
  let c=0;const [,l]=botao(this,485,162,CENARIOS[0].n,()=>{c=(c+1)%CENARIOS.length;this.registry.set('cen',c);l.setText(CENARIOS[c].n)},200,40,0x6a2c91);this.registry.set('cen',0);txt(this,485,122,'Cenário (toque para mudar)',14)}}
class Garagem extends Phaser.Scene{constructor(){super('Garagem')}
 create(d){base(this,'Garagem');const id=d.ver??S.atual,m=MOTOS[id],p=S.motos[id],re=()=>{salvar();this.scene.restart({ver:id})};
  txt(this,560,28,'R$ '+S.grana,20,'#7CFC9A');this.add.rectangle(170,190,300,170,0x34324f);
  desenhaMoto(this,170,250,id,p||{cor:0,roda:0,esc:0},0,3);
  botao(this,45,78,'<',()=>this.scene.restart({ver:(id+MOTOS.length-1)%MOTOS.length}),40);botao(this,295,78,'>',()=>this.scene.restart({ver:(id+1)%MOTOS.length}),40);txt(this,170,78,m.n,22);
  const sp=specs(id,p||{motor:0,cambio:0,prep:0});txt(this,170,305,`${Math.round(sp.vmax*3.6)} km/h | torque ${sp.ac.toFixed(1)} | ${m.peso} kg | ${m.g} marchas\nestabilidade ${sp.est.toFixed(2)} | empinada ${m.emp}`,13);
  const pagar=(v,fn)=>{if(S.grana<v){Audio2.tom(110,.2);return}S.grana-=v;fn();re()};
  if(!p){botao(this,480,180,`Comprar por R$ ${m.preco}`,()=>pagar(m.preco,()=>{S.motos[id]={cor:0,roda:0,esc:0,motor:0,cambio:0,prep:0};S.atual=id}),240,44);return}
  [['Pintura','cor',CORES.length,100],['Rodas','roda',3,200],['Escapamento','esc',3,250]].forEach(([n,k,q,v],i)=>botao(this,480,76+i*40,`${n} ${p[k]+1}/${q}  (R$ ${v})`,()=>pagar(v,()=>p[k]=(p[k]+1)%q),260));
  [['Motor','motor'],['Transmissão','cambio'],['Desempenho','prep']].forEach(([n,k],i)=>{const v=400*(p[k]+1);botao(this,480,196+i*40,p[k]<3?`${n} nv ${p[k]}/3  (R$ ${v})`:`${n} no máximo`,()=>p[k]<3&&pagar(v,()=>p[k]++),260,34,0x1565c0)});
  botao(this,480,326,S.atual==id?'Moto em uso':'Usar esta moto',()=>{S.atual=id;re()},260,32,0x6a2c91)}}
class Config extends Phaser.Scene{constructor(){super('Config')}
 create(){base(this,'Configurações');const re=()=>{salvar();this.scene.restart()};
  botao(this,320,100,'Som: '+(S.som?'ligado':'desligado'),()=>{S.som=!S.som;re()},260);
  botao(this,320,148,'Volume: '+Math.round(S.vol*100)+'%',()=>{S.vol=S.vol>=1?.25:S.vol+.25;re()},260);
  botao(this,320,196,'Câmbio: '+(S.auto?'automático':'manual'),()=>{S.auto=!S.auto;re()},260);
  let c=false;const [,l]=botao(this,320,268,'Apagar progresso',()=>{if(!c){c=true;l.setText('Toque de novo para apagar');return}S=NOVO();re()},260,34,0x9b2335)}}
class Creditos extends Phaser.Scene{constructor(){super('Creditos')}
 create(){base(this,'Créditos');txt(this,320,180,'ARRANCADA BR\n\nMicrotech\n\nFeito com Phaser 3\nArte e sons gerados pelo próprio código',18)}}
