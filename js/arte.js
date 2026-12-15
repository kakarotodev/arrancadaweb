// Pixel art desenhada em baixa resolução e ampliada
function tela(cena,key,w,h,fn){if(cena.textures.exists(key))return key;const t=cena.textures.createCanvas(key,w,h),x=t.getContext();
 const R=(c,a,b,l,al)=>{x.fillStyle='#'+c.toString(16).padStart(6,'0');x.fillRect(a,b,l,al)};
 const L=(c,x1,y1,x2,y2,e=2)=>{const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1));for(let i=0;i<=n;i++)R(c,Math.round(x1+(x2-x1)*i/n),Math.round(y1+(y2-y1)*i/n),e,e)};
 const C=(c,cx,cy,r)=>{for(let y=-r;y<=r;y++){const d=Math.round(Math.sqrt(r*r-y*y));R(c,cx-d,cy+y,d*2+1,1)}};
 fn(R,L,C);t.refresh();return key}
function roda(s,tipo){return tela(s,'roda'+tipo,23,23,(R,L,C)=>{C(0x111118,11,11,11);C(0x3b3b46,11,11,9);C(0xb9bec9,11,11,7);C(0x1d1d28,11,11,6);
 const cor=[0xc9ced8,0xf2b705,0xd62839][tipo],n=[6,3,5][tipo];for(let i=0;i<n;i++){const a=i*Math.PI*2/n;L(cor,11,11,Math.round(11+Math.cos(a)*6),Math.round(11+Math.sin(a)*6),tipo?2:1)}C(0x777d8a,11,11,2)})}
function moto(s,id,p,piloto){return tela(s,`m${id}-${p.cor}-${p.esc}-${piloto}`,64,48,(R,L,C)=>{const c=CORES[p.cor],xr=id==4,y=xr?-3:0;
 L(0x8c929e,12,37,26,32);L(0xc9ced8,50,37,43,19+y);L(0x777d8a,52,37,45,19+y,1);
 R(0x2b2b36,25,28+y,17,10);R(0x8c929e,28,30+y,10,7);for(let i=0;i<3;i++)R(0x44444f,28,31+i*2+y,10,1);C(0xc9ced8,33,36+y,3);
 const ey=[36,32,39][p.esc];L(0x666c78,39,34+y,34,39,2);L(p.esc?0xc9ced8:0x555a66,34,39,8,ey,p.esc==2?4:3);R(0xf2b705,7,ey,2,3);
 R(c,27,21+y,17,8);R(c,30,19+y,11,2);R(0xffffff,30,24+y,12,1);R(0x14141c,14,23+y,15,4);R(c,11,24+y,8,5);R(0xff4040,9,25+y,2,3);
 if(id==5)R(c,40,23+y,8,10);
 R(c,43,18+y,6,7);R(0xfff3b0,49,20+y,2,3);L(0x14141c,45,18+y,42,14+y);R(c,45,xr?22:28,10,2);R(c,8,xr?22:28,9,2);
 if(piloto){const j=piloto==1?0x1f6f54:0x6a2c91;L(0x263a5e,22,21+y,34,23+y,4);L(0x263a5e,34,23+y,35,35+y,3);R(0x111118,34,36+y,6,3);
  L(j,22,19+y,32,9+y,6);L(j,31,12+y,42,16+y,3);R(0xd99a6c,42,15+y,3,3);C(c,37,7+y,6);R(0x10202e,39,5+y,5,4);R(0x9fd8ff,40,5+y,2,1);R(0xffffff,33,3+y,6,1)}})}
function desenhaMoto(s,x,y,id,p,piloto,esc=2){const k=roda(s,p.roda);const a=s.add.image(-19*esc,-11*esc,k).setScale(esc),b=s.add.image(19*esc,-11*esc,k).setScale(esc);
 const corpo=s.add.image(0,-24*esc,moto(s,id,p,piloto)).setScale(esc);const c=s.add.container(x,y,[a,b,corpo]);c.rodas=[a,b];return c}
function fundo(s,i){const C_=CENARIOS[i];
 tela(s,'longe'+i,160,60,(R,L,C)=>{for(let x=0;x<160;x+=20){const h=18+(x*7)%30;if(C_.t=='predios'){R(0x3d3f66,x,60-h,17,h);for(let y=64-h;y<56;y+=6)for(let j=2;j<15;j+=5)R((x+y+j)%3?0xffe08a:0x25264a,x+j,y,2,3)}
   else{C(0x3f7d5a,x+10,52-h/3,10);C(0x2f6848,x+2,56,9);R(0x3f7d5a,x,52,20,8)}}});
 tela(s,'perto'+i,160,60,(R,L,C)=>{if(C_.t=='casas'){[[4,0xf4a259],[58,0x5b8e7d],[112,0xe76f8a]].forEach(([x,c])=>{R(c,x,30,40,30);for(let j=0;j<10;j++)R(0xa8432f,x+j*2-1,30-j,42-j*4,1);R(0x3a2a22,x+6,42,9,18);R(0x9fd8ff,x+24,39,10,9)})}
  else if(C_.t=='arvores'){for(let x=20;x<160;x+=55){L(0x6b4a2f,x,60,x+2,30,3);C(0x2e8b57,x,28,13);C(0x3fa66a,x+9,22,9)}}
  else if(C_.t=='publico'){R(0x777d8a,0,38,160,22);for(let x=2;x<160;x+=8){C(0xd99a6c,x+3,32+x%5,3);R(CORES[x%5],x,36+x%5,7,10)}R(0xf4f4f4,0,48,160,2)}
  else if(C_.t=='posto'){R(0xd62839,10,12,90,8);R(0xf4f4f4,10,20,90,3);R(0xc9ced8,18,23,4,37);R(0xc9ced8,88,23,4,37);for(const x of[36,64]){R(0xf2b705,x,38,11,22);R(0x222230,x+2,41,7,6)}R(0x1565c0,130,14,22,20);R(0xc9ced8,139,34,3,26)}
  else{for(let x=10;x<160;x+=50){R(0x777d8a,x,8,2,52);R(0x777d8a,x,8,12,2);C(0xffe9a0,x+12,12,3)}R(0x16a34a,35,30,26,12);R(0xffffff,38,35,20,2);R(0x777d8a,47,42,2,18)}})}
