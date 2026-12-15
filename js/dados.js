// kmh: final, ac: aceleração m/s², peso kg, est: estabilidade, emp: empinada, g: marchas
const MOTOS=[
{n:'Pop 125',preco:0,kmh:105,ac:6,peso:95,est:1.2,emp:.7,g:4},
{n:'Strada 150',preco:1500,kmh:118,ac:6.8,peso:116,est:1.1,emp:.85,g:5},
{n:'Fan 160',preco:2800,kmh:124,ac:7.2,peso:119,est:1.15,emp:.9,g:5},
{n:'Titã 160',preco:3800,kmh:131,ac:7.5,peso:121,est:1.05,emp:1,g:5},
{n:'XR Trilha 300',preco:6000,kmh:142,ac:8.6,peso:145,est:.85,emp:1.4,g:5},
{n:'Fazendeira 250',preco:7500,kmh:152,ac:8.2,peso:148,est:1.3,emp:.8,g:6}];
const NIVEIS=[
{n:'Iniciante',reac:.65,erro:.16,f:.86,premio:300},
{n:'Intermediário',reac:.45,erro:.09,f:.96,premio:550},
{n:'Experiente',reac:.3,erro:.05,f:1.06,premio:900},
{n:'Profissional',reac:.18,erro:.02,f:1.16,premio:1500}];
const CENARIOS=[
{n:'Rua do bairro',ceu:0x6fc3df,chao:0x4a4a55,t:'casas'},
{n:'Estrada',ceu:0xf2a65a,chao:0x55504c,t:'arvores'},
{n:'Pista de arrancada',ceu:0x8ecae6,chao:0x33333d,t:'publico'},
{n:'Posto',ceu:0xb8e0d2,chao:0x5a5a62,t:'posto'},
{n:'Centro',ceu:0x9aa6c8,chao:0x44444f,t:'predios'},
{n:'Noturno',ceu:0x17163a,chao:0x26252f,t:'predios',noite:true}];
const CORES=[0xd62839,0x1565c0,0x16a34a,0xf2b705,0x222230,0xf4f4f4];
