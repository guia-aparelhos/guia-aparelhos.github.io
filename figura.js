/* Personagem própria da Panobianco, desenhada por código. Cada cena recebe t (0 = começo, 1 = fim). */
const K={lin:'#1d2433',pele:'#e9a983',pele2:'#d18f6b',cab:'#4a2a1c',cab2:'#633a27',blu:'#f47721',blu2:'#d45f10',cal:'#2c3550',cal2:'#1f263b',ten:'#ffffff',ten2:'#dfe5ec',m1:'#aab4c2',m2:'#8793a5',m3:'#d3dae3',est:'#3a4254'};
/* os dois personagens fazem o mesmo movimento; muda só o corpo e a roupa */
let HOMEM=false;
const PELES={f:{pele:'#e9a983',pele2:'#d18f6b',cab:'#4a2a1c',cab2:'#633a27'},m:{pele:'#c98d66',pele2:'#ad7450',cab:'#2a1d19',cab2:'#43302a'}};
function desenhar(n,t,k,homem){HOMEM=!!homem;Object.assign(K,PELES[homem?'m':'f']);return CENAS[n](t,k)}
const L={tr:98,cx:88,pe:84,br:60,an:54};
const rad=g=>g*Math.PI/180, P=(o,g,d)=>[o[0]+Math.cos(rad(g))*d,o[1]-Math.sin(rad(g))*d], mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):a+(b-a)*t;
const ang=(a,b)=>Math.atan2(a[1]-b[1],b[0]-a[0])*180/Math.PI, F=v=>v.toFixed(1);
function ik(a,b,l1,l2,s){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy),l1+l2-.5),c=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d)))),g=Math.atan2(dy,dx)+s*c;return[a[0]+Math.cos(g)*l1,a[1]+Math.sin(g)*l1]}
/* curva fechada suave */
function sua(p){let s='';const n=p.length;for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];if(!i)s=`M${F(b[0])} ${F(b[1])}`;s+=`C${F(b[0]+(c[0]-a[0])/6)} ${F(b[1]+(c[1]-a[1])/6)} ${F(c[0]-(d[0]-b[0])/6)} ${F(c[1]-(d[1]-b[1])/6)} ${F(c[0])} ${F(c[1])}`}return s+'Z'}
/* pontos locais (ao longo do osso u, para o lado v) -> tela; lado + = frente */
const loc=(o,g,pts,esp=1)=>pts.map(([u,v])=>{const c=Math.cos(rad(g)),s=Math.sin(rad(g));return[o[0]+c*u+s*v*esp,o[1]-s*u+c*v*esp]});
const forma=(d,c)=>({d,c});
/* contorno único por grupo: primeiro tudo com traço grosso, depois só as cores */
const grupo=(fs)=>fs.map(f=>`<path d="${f.d}" fill="${K.lin}" stroke="${K.lin}" stroke-width="5" stroke-linejoin="round"/>`).join('')+fs.map(f=>`<path d="${f.d}" fill="${f.c}"/>`).join('');
const solto=f=>`<path d="${f.d}" fill="${f.c}"/>`;
/* membros: perfil [u 0..1, raio frente, raio trás] */
function membro(a,b,perfil,c,esp){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),g=ang(a,b);const f=perfil.map(([u,r])=>[u*l,r]),t=perfil.map(([u,,r])=>[u*l,-r]).reverse();return forma(sua(loc(a,g,[...f,...t],esp)),c)}
const COXA=[[-.14,10,12],[0,21,23],[.35,22,20],[.75,17,15],[1,14,13],[1.1,8,8]];
const CANELA=[[-.12,7,7],[0,13,12],[.3,18,12],[.6,13,9],[.95,8,8],[1.04,5,5]];
const BRACO=[[-.16,8,8],[0,13,13],[.4,12,11],[.85,9,9],[1.08,6,6]];
const ANTE=[[-.12,6,6],[0,9,9],[.3,10,10],[.9,6.5,6.5],[1.02,4,4]];
function pe(t,g,c){/* g = direção da ponta do pé */return forma(sua(loc(t,g,[[-13,-6],[-14,8],[-12,17],[10,17],[38,17],[42,11],[34,4],[16,-4],[7,-10],[-6,-11]])),c)}
const COXAH=[[-.14,11,13],[0,22,24],[.35,23,21],[.75,18,16],[1,14,13],[1.1,8,8]];
const BERM=[[-.15,12,14],[0,24,26],[.3,25,24],[.6,23,22],[.76,22,21],[.8,17,16]];
const CANELAH=[[-.12,7,7],[0,13,12],[.28,19,12],[.6,13,9],[.95,8,8],[1.04,5,5]];
const MEIA=[[.74,9.5,8.5],[.8,10,9],[.95,9,9],[1.05,6,6]];
const BRACOH=[[-.18,10,10],[0,16,16],[.4,15,13],[.85,10,10],[1.08,7,7]];
const MANGA=[[-.24,11,11],[0,18,18],[.3,18,17],[.46,17,16],[.5,12,11]];
const ANTEH=[[-.12,7,7],[0,10,10],[.3,12,12],[.9,7.5,7.5],[1.02,5,5]];
function perna(q,j,t,gp,far){if(HOMEM){const p=far?K.pele2:K.pele;return grupo([pe(t,gp,far?K.ten2:K.ten),membro(j,t,CANELAH,p,1),membro(j,t,MEIA,far?K.ten2:K.ten,1),membro(q,j,COXAH,p,1),membro(q,j,BERM,far?K.cal2:K.cal,1)])}
 const c=far?K.cal2:K.cal;return grupo([pe(t,gp,far?K.ten2:K.ten),membro(j,t,CANELA,c,1),membro(q,j,COXA,c,1)])}
function braco(o,c,m,far){const p=far?K.pele2:K.pele,g=ang(c,m);const b=membro(o,c,HOMEM?BRACOH:BRACO,p,1);
 return grupo([membro(c,m,HOMEM?ANTEH:ANTE,p,1),b,...(HOMEM?[membro(o,c,MANGA,far?K.blu2:K.blu,1)]:[]),forma(sua(loc(m,g,[[-5,-6],[-5,6],[4,9],[13,8],[16,1],[12,-8],[3,-8]])),p)])}
function tronco(q,g){if(HOMEM){const pesc=forma(sua(loc(q,g,[[90,-9],[90,10],[100,12],[112,11],[122,9],[122,-9],[108,-12],[98,-15]])),K.pele);
  const quad=forma(sua(loc(q,g,[[-18,-8],[-16,13],[2,20],[14,19],[14,-18],[0,-24],[-13,-19]])),K.cal);
  const cam=forma(sua(loc(q,g,[[4,19],[20,18],[40,18],[58,21],[74,24],[88,20],[98,12],[104,6],[104,-9],[95,-18],[78,-21],[58,-19],[38,-16],[20,-18],[4,-22]])),K.blu);
  return grupo([pesc,quad,cam])+`<path d="${sua(loc(q,g,[[4,19],[9,18.5],[9,-21],[4,-22]]))}" fill="${K.blu2}"/>`}
 const pele=forma(sua(loc(q,g,[[84,-8],[84,9],[98,11],[112,9],[122,8],[122,-8],[108,-9],[98,-13]])),K.pele);
 const quad=forma(sua(loc(q,g,[[-18,-6],[-16,12],[2,20],[20,17],[34,14],[34,-13],[18,-21],[0,-26],[-13,-20]])),K.cal);
 const bar=forma(sua(loc(q,g,[[26,15],[40,13],[52,14],[52,-12],[40,-12],[26,-16]])),K.pele);
 const top=forma(sua(loc(q,g,[[46,13],[54,17],[64,25],[74,27],[84,22],[95,14],[103,6],[103,-7],[94,-15],[78,-17],[60,-14],[46,-12]])),K.blu);
 return grupo([pele,bar,quad,top])+`<path d="${sua(loc(q,g,[[46,13],[51,14],[51,-12],[46,-12]]))}" fill="${K.blu2}"/><path d="${sua(loc(q,g,[[27,15],[33,14],[33,-13],[27,-16]]))}" fill="${K.cal2}"/>`}
function cabeca(q,g,gc){const o=P(q,g,L.tr+20);if(HOMEM){
  const rosto=forma(sua(loc(o,gc,[[-5,-7],[-3,7],[-4,18],[2,24],[10,24],[16,28],[22,23],[35,22],[45,12],[47,-4],[36,-20],[18,-21],[4,-16]])),K.pele);
  const cab=forma(sua(loc(o,gc,[[37,24],[46,21],[52,8],[51,-8],[43,-21],[29,-25],[14,-22],[8,-15],[14,-9],[22,-8],[26,-1],[30,2],[33,7],[36,15]])),K.cab);
  const or=loc(o,gc,[[18,-4]])[0];
  return grupo([rosto])+grupo([cab])+`<path d="${sua(loc(o,gc,[[46,12],[48,0],[43,-13],[40,-8],[42,3]]))}" fill="${K.cab2}"/><ellipse cx="${F(or[0])}" cy="${F(or[1])}" rx="4.5" ry="6" fill="${K.pele2}" stroke="${K.lin}" stroke-width="1.6"/>`}
 /* base do crânio */
 const rosto=forma(sua(loc(o,gc,[[-4,-6],[-2,6],[-3,17],[4,22],[11,22],[16,26],[22,22],[34,21],[44,12],[46,-4],[36,-19],[18,-21],[4,-15]])),K.pele);
 const cab=forma(sua(loc(o,gc,[[38,22],[47,14],[51,0],[46,-15],[34,-25],[18,-26],[4,-18],[6,-9],[16,-5],[22,2],[32,8],[35,16]])),K.cab);
 const nuca=P(o,gc,0),r=loc(o,gc,[[38,-23]])[0];
 const rabo=forma(sua([[r[0]+3,r[1]-5],[r[0]-12,r[1]-8],[r[0]-25,r[1]+6],[r[0]-28,r[1]+30],[r[0]-20,r[1]+54],[r[0]-13,r[1]+36],[r[0]-8,r[1]+18],[r[0]+4,r[1]+7]]),K.cab);
 const or=loc(o,gc,[[19,-3]])[0];
 return grupo([rabo])+grupo([rosto])+grupo([cab])+`<path d="${sua(loc(o,gc,[[44,10],[47,0],[43,-12],[39,-8],[41,2]]))}" fill="${K.cab2}"/>`+`<ellipse cx="${F(or[0])}" cy="${F(or[1])}" rx="4.5" ry="6" fill="${K.pele2}" stroke="${K.lin}" stroke-width="1.6"/><circle cx="${F(r[0]-1)}" cy="${F(r[1])}" r="5" fill="${K.blu}" stroke="${K.lin}" stroke-width="2"/>`}
/* p: quadril, g tronco, gc cabeça, mao, cot(+1/-1), tor(tornozelo), joe, gp; *2 = lado de trás */
function pessoa(p){const o=P(p.q,p.g,L.tr-8),q2=p.q2||p.q,o2=p.o2||o;const c=p.c||ik(o,p.m,L.br,L.an,p.sc||1),c2=p.c2||ik(o2,p.m2||p.m,L.br,L.an,p.sc||1);
 const j=p.j||ik(p.q,p.t,L.cx,L.pe,p.sj||-1),t2=p.t2||p.t,j2=p.j2||ik(q2,t2,L.cx,L.pe,p.sj||-1);
 return{atras:braco(o2,c2,p.m2||p.m,1)+perna(q2,j2,t2,p.gp||0,1),meio:perna(p.q,j,p.t,p.gp||0)+tronco(p.q,p.g)+cabeca(p.q,p.g,p.gc??p.g),braco:braco(o,c,p.m),o,j}}
/* peças da máquina */
const barra=(a,b,w=12,c=K.m1)=>`<path d="M${F(a[0])} ${F(a[1])}L${F(b[0])} ${F(b[1])}" stroke="${K.lin}" stroke-width="${w+5}" stroke-linecap="round"/><path d="M${F(a[0])} ${F(a[1])}L${F(b[0])} ${F(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const almo=(a,b,w=20)=>barra(a,b,w,K.est);
const disco=(c,r,k=K.est)=>`<circle cx="${F(c[0])}" cy="${F(c[1])}" r="${r}" fill="${k}" stroke="${K.lin}" stroke-width="3"/><circle cx="${F(c[0])}" cy="${F(c[1])}" r="${F(r*.62)}" fill="none" stroke="${K.m2}" stroke-width="2.5"/><circle cx="${F(c[0])}" cy="${F(c[1])}" r="${F(Math.max(3,r*.2))}" fill="${K.m3}" stroke="${K.lin}" stroke-width="2"/>`;
const cabo=(...p)=>`<path d="M${p.map(x=>F(x[0])+' '+F(x[1])).join('L')}" fill="none" stroke="${K.lin}" stroke-width="3"/>`;
const torre=(x,y,w,h,s)=>{let r=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${K.m1}" stroke="${K.lin}" stroke-width="3"/><rect x="${x+9}" y="${y+12}" width="${w-18}" height="${h-24}" rx="4" fill="${K.m3}" stroke="${K.lin}" stroke-width="2"/>`;const n=9,a=11,yb=y+h-14;for(let i=0;i<n;i++){const up=i>=n-4?s:0;r+=`<rect x="${x+13}" y="${F(yb-(i+1)*a-up)}" width="${w-26}" height="9" rx="2" fill="${i>=n-4?K.blu:K.est}" stroke="${K.lin}" stroke-width="1.6"/>`}return r+cabo([x+w/2,y+12],[x+w/2,yb-n*a-s])};
const cena=(corpo,x=256,w=190)=>`<rect width="512" height="512" fill="#fff1e6"/><circle cx="256" cy="236" r="205" fill="#ffe2cc"/><ellipse cx="${x}" cy="462" rx="${w}" ry="15" fill="#f3c6a3"/>`+corpo;


/* peças que se repetem */
const base=(a,b)=>barra([a,452],[b,452],12);
const assento=(q,l=62)=>almo([q[0]-16,q[1]+36],[q[0]+l,q[1]+36],18);
const pe1=(q,dx=22)=>barra([q[0]+dx,q[1]+46],[q[0]+dx,452],14);
const encosto=(q,g,a=6,b=112)=>{const o=P(q,g+90,33);return almo(P(o,g,a),P(o,g,b),18)};
const ponta=(B,th)=>{const v=loc([0,0],th,[[30,17]])[0];return[B[0]-v[0],B[1]-v[1]]};
const bolinha=(c,r=10)=>disco(c,r,K.m3);
const pega=(m,g=90,l=13)=>barra(P(m,g,l),P(m,g,-l),8,K.est);
const C=f=>Math.cos(f*2*Math.PI), S=f=>Math.sin(f*2*Math.PI);
/* pessoa vista de frente (ou de costas) */
function frontal(p){const x=p.x??256,y=p.y,cs=p.costas,lado=s=>{const q=[x+s*21,y+4],j=[x+s*p.j[0],p.j[1]],t=[x+s*p.t[0],p.t[1]];
  const pf=forma(sua([[t[0]-12,t[1]-6],[t[0]-13,t[1]+10],[t[0]-15+s*3,t[1]+20],[t[0]+s*3,t[1]+24],[t[0]+15+s*3,t[1]+20],[t[0]+13,t[1]+10],[t[0]+12,t[1]-6]]),K.ten);
  if(HOMEM)return grupo([pf,membro(j,t,[[-.12,8,8],[0,14,14],[.3,16,16],[.65,11,11],[.96,8,8],[1.04,5,5]],K.pele),membro(j,t,[[.72,11,11],[.8,11,11],[.96,9,9],[1.05,6,6]],K.ten),membro(q,j,[[-.14,12,12],[0,21,21],[.4,20,20],[1,15,15],[1.12,9,9]],K.pele),membro(q,j,[[-.16,14,14],[0,23,23],[.4,24,24],[.72,23,23],[.78,18,18]],K.cal)]);
  return grupo([pf,membro(j,t,[[-.12,8,8],[0,14,14],[.3,15,15],[.65,11,11],[.96,8,8],[1.04,5,5]],K.cal),membro(q,j,[[-.14,12,12],[0,22,22],[.4,20,20],[1,15,15],[1.12,9,9]],K.cal)])};
 const br=s=>{const o=[x+s*37,y-84],m=p.m[s<0?0:1],c=(p.c||[])[s<0?0:1]||ik(o,m,L.br,L.an,s*(p.sc||-1));return braco(o,c,m)+(HOMEM&&!cs?`<ellipse cx="${x+s*27}" cy="${F(y-84)}" rx="13" ry="11" fill="${K.blu}"/>`:'')};
 const sm=a=>sua([...a.map(([u,v])=>[x+v,y-u]),...a.slice().reverse().map(([u,v])=>[x-v,y-u])]);
 const corpo=HOMEM?grupo([forma(sm([[124,11],[104,13],[96,30],[84,38]]),K.pele),forma(sm([[20,27],[0,36],[-18,36],[-28,16]]),K.cal),forma(sm([[103,15],[97,32],[86,44],[70,42],[50,35],[28,31],[4,33]]),K.blu)])+`<path d="${sm([[9,32],[4,33]])}" fill="${K.blu2}"/>`+(cs?'':`<path d="${sm([[107,10],[100,11],[95,4]])}" fill="${K.pele}"/>`):grupo([forma(sm([[124,9],[102,11],[94,30],[84,40],[70,38],[66,30]]),K.pele),forma(sm([[56,27],[38,24],[20,28]]),K.pele),forma(sm([[28,25],[16,34],[0,39],[-18,38],[-28,16]]),K.cal),forma(sm([[97,20],[90,27],[76,32],[62,34],[46,27]]),K.blu)])
  +`<path d="${sm([[51,28],[46,27]])}" fill="${K.blu2}"/>`+(cs?'':`<path d="${sm([[104,9],[96,14],[88,9],[84,2]])}" fill="${K.pele}"/>`)+(cs?'':`<path d="M${x-7} ${F(y-64)}Q${x} ${F(y-59)} ${x+7} ${F(y-64)}" stroke="${K.blu2}" stroke-width="2" fill="none"/>`);
 const h=y-142,cab=HOMEM?(cs?grupo([forma(sua([[x-27,h+2],[x-23,h+9],[x-25,h-5]]),K.pele2),forma(sua([[x+27,h+2],[x+23,h+9],[x+25,h-5]]),K.pele2),forma(sua([[x-24,h-6],[x-20,h+18],[x,h+28],[x+20,h+18],[x+24,h-6],[x,h-26]]),K.pele),forma(sua([[x-26,h],[x-26,h-16],[x-13,h-31],[x+13,h-31],[x+26,h-16],[x+26,h],[x+19,h+13],[x,h+17],[x-19,h+13]]),K.cab)])
   :grupo([forma(sua([[x-28,h+2],[x-23,h+9],[x-25,h-6]]),K.pele2),forma(sua([[x+28,h+2],[x+23,h+9],[x+25,h-6]]),K.pele2),forma(sua([[x-25,h-8],[x-24,h+8],[x-16,h+23],[x-6,h+29],[x+6,h+29],[x+16,h+23],[x+24,h+8],[x+25,h-8],[x+12,h-25],[x-12,h-25]]),K.pele)])+grupo([forma(sua([[x-26,h-2],[x-29,h-16],[x-18,h-32],[x+3,h-37],[x+21,h-31],[x+29,h-15],[x+26,h-2],[x+21,h-13],[x+8,h-18],[x-8,h-17],[x-21,h-12]]),K.cab)])):cs?grupo([forma(sua([[x-27,h],[x-25,h-18],[x-12,h-31],[x+12,h-31],[x+25,h-18],[x+27,h],[x+18,h+20],[x,h+25],[x-18,h+20]]),K.cab)])+grupo([forma(sua([[x-8,h-10],[x-13,h+14],[x-9,h+48],[x,h+62],[x+9,h+48],[x+13,h+14],[x+8,h-10]]),K.cab)])+`<rect x="${x-9}" y="${F(h-14)}" width="18" height="9" rx="4" fill="${K.blu}" stroke="${K.lin}" stroke-width="2"/>`
  :grupo([forma(sua([[x+14,h-22],[x+32,h-18],[x+38,h+10],[x+31,h+42],[x+24,h+20],[x+20,h]]),K.cab)])+grupo([forma(sua([[x-27,h+2],[x-23,h+8],[x-25,h-6]]),K.pele2),forma(sua([[x+27,h+2],[x+23,h+8],[x+25,h-6]]),K.pele2),forma(sua([[x-24,h-8],[x-23,h+8],[x-13,h+23],[x,h+28],[x+13,h+23],[x+23,h+8],[x+24,h-8],[x+12,h-25],[x-12,h-25]]),K.pele)])+grupo([forma(sua([[x-25,h+3],[x-28,h-14],[x-16,h-31],[x+4,h-34],[x+22,h-26],[x+28,h-12],[x+25,h+3],[x+19,h-9],[x+4,h-17],[x-10,h-13],[x-19,h-7]]),K.cab)]);
 return{pernas:lado(-1)+lado(1),corpo:corpo+cab,bracos:br(-1)+br(1),be:br(-1),bd:br(1)}}

const tr=(t,a)=>mix(0,a||70,t);
/* exercícios que se parecem usam a mesma montagem */
function legpress(t){const q=[176,366],s=45,d=mix(102,168,t),tor=P(q,s,d),gp=s+90,pl=P(tor,s,20),a=P(pl,135,62),b=P(pl,-45,34);
 const p=pessoa({q,g:138,gc:118,m:[214,402],sc:-1,c:[156,354],t:tor,gp}),k=(650-b[0]-b[1])/2,r=[b[0]+k,b[1]+k];
 return cena(base(72,440)+barra([434,452],[434,222],12)+barra([238,412],[222,452],12)+barra([238,412],[440,210],14,K.m2)+barra(b,r,12)+disco(P(P(pl,s,26),-45,14),36)+barra([130,402],[130,452],12)+p.atras+encosto(q,138,-6,118)+almo([168,405],[216,405],18)+p.meio+barra([196,410],[220,390],8)+p.braco+almo(a,b,10))}
function pernaSent(t,flex){const q=[200,300],j=[287,297],g=flex?mix(-8,-108,t):mix(-106,-8,t),tor=P(j,g,L.pe),e=[287,305],rol=P(tor,flex?g-90:g+90,21);
 const p=pessoa({q,g:99,gc:90,m:[228,342],c:[178,268],j,t:tor,gp:g+84});
 return cena(torre(66,130,66,322,tr(t,60))+base(90,334)+pe1(q,16)+barra([287,330],[287,452],12)+barra([150,330],[150,452],12)+barra(e,rol,10,K.m2)+p.atras+encosto(q,99,-10,108)+almo([176,336],[268,336],20)+p.meio+(flex?barra([262,268],[300,310],9,K.m2)+almo([240,266],[272,264],16):'')+disco(e,13,K.m2)+barra([228,366],[228,342],8)+p.braco+disco(rol,15))}
function puxador(t,tri){const q=[212,348],g=mix(93,103,t),m=mix([tri?262:250,160],[tri?250:244,tri?272:262],t),p=pessoa({q,g,gc:mix(98,94,t),m,t:[298,435]});
 return cena(torre(368,66,70,386,tr(t,100))+barra([402,56],[264,56],13)+base(180,440)+barra([330,452],[330,318],12)+barra([330,318],[288,318],10)+cabo([264,64],[m[0]+4,m[1]-6])+bolinha([264,62],12)+p.atras+assento(q,56)+pe1(q,16)+p.meio+almo([272,320],[300,320],20)+(tri?`<path d="M${F(m[0]+4)} ${F(m[1]-30)}L${F(m[0]-10)} ${F(m[1]+6)}L${F(m[0]+18)} ${F(m[1]+6)}Z" fill="none" stroke="${K.lin}" stroke-width="7" stroke-linejoin="round"/>`:barra([m[0]-16,m[1]+8],[m[0]+22,m[1]-8],8,K.m2))+p.braco,268,180)}
function scott(t,maq){const q=[190,348],o=P(q,86,90),c=P(o,-46,60),m=P(c,mix(-38,84,t),L.an),p=pessoa({q,g:86,gc:88,m,c,t:[268,435]});
 return cena((maq?torre(372,150,66,302,tr(t,80)):'')+base(150,maq?400:350)+barra([262,350],[300,452],13)+p.atras+assento(q,44)+pe1(q,10)+p.meio+almo([218,300],[262,348],20)+(maq?'':disco(P(c,ang(c,m),62),28))+barra([c[0]+2,c[1]+4],[m[0]+6,m[1]],9,K.m2)+disco(c,9,K.m2)+p.braco+(maq?pega(m,ang(c,m)+90,11):barra([m[0]+2,m[1]-4],[m[0]+10,m[1]+6],9,K.est)),256,180)}
function rosca(t,corda){const q=[206,270],o=P(q,87,90),c=P(o,-84,60),m=P(c,mix(-66,66,t),L.an),p=pessoa({q,g:87,gc:88,m,c,t:[200,435],t2:[222,434]});
 return cena(torre(360,110,70,342,tr(t,80))+base(340,444)+cabo([366,428],[m[0]+6,m[1]+2])+bolinha([362,428],12)+p.atras+p.meio+(corda?barra(P(m,ang(c,m)+90,16),P(m,ang(c,m)-90,14),6,'#e8d9b8'):barra([m[0]-4,m[1]+6],[m[0]+14,m[1]-6],9,K.m2))+p.braco,286,170)}
function adab(t,fecha){const a=fecha?1-t:t,y=312,j=[mix(27,76,a),y+38],tt=[mix(26,88,a),410],p=frontal({y,j,t:tt,m:[[178,354],[334,354]],c:[[176,284],[336,284]]});
 const al=s=>almo([256+s*(j[0]+(fecha?-21:23)),j[1]-18],[256+s*(j[0]+(fecha?-21:23)),j[1]+22],13)+barra([256+s*30,y+92],[256+s*(tt[0]+6),tt[1]+24],8,K.m2);
 return cena(barra([256,400],[256,452],18)+base(170,342)+almo([256,196],[256,296],74)+almo([206,y+32],[306,y+32],22)+barra([168,y+48],[168,y+24],9)+barra([344,y+48],[344,y+24],9)+barra([168,y+50],[344,y+50],10)+p.corpo+p.pernas+al(-1)+al(1)+p.bracos)}
function esteira(giro,corre){const f=1-giro;/* o pé apoiado vai para trás com a lona; o levantado vai para a frente */const q=[238,264-(corre?Math.abs(S(f))*7:Math.abs(S(f))*2)],A=corre?56:44,B=corre?46:22,tz=k=>{const c=C(f+k),s=S(f+k);return[240+A*c,(corre?416:418)-Math.max(0,s)*B-(c<0?0:0)]},gz=k=>{const s=S(f+k),c=C(f+k);return s>0?mix(-38,10,(c+1)/2):0};
 const g=corre?82:87,o=P(q,g,90),b=corre?88:26,c=P(o,-92-28*C(f)*(corre?1.3:.8),60),c2=P(o,-92+28*C(f)*(corre?1.3:.8),60);
 const m=P(c,-92-28*C(f)*(corre?1.3:.8)+b,54),m2=P(c2,-92+28*C(f)*(corre?1.3:.8)+b,54);
 const pn=k=>{const t=tz(k),d=Math.hypot(t[0]-q[0],t[1]-q[1]);return t};
 const p=pessoa({q,g,gc:88,m,c,m2,c2,t:pn(0),t2:pn(.5),gp:0});const t1=pn(0),t2=pn(.5);
 const pr=(t,gg,far)=>perna(q,ik(q,t,L.cx,L.pe,-1),t,gg,far);
 return cena(barra([112,446],[400,446],24,K.est)+[0,1,2,3,4].map(i=>{const x=392-((i+(giro*(corre?4:3))%1)/5)*270;return`<path d="M${F(x)} 437L${F(x-8)} 455" stroke="${K.m2}" stroke-width="3"/>`}).join('')+barra([396,440],[366,232],13)+barra([366,232],[322,262],10)+almo([352,206],[378,236],22)+braco(o,c2,m2,1)+pr(t2,gz(.5),1)+pr(t1,gz(0))+tronco(q,g)+cabeca(q,g,88)+p.braco,256,180)}
const CENAS={
1:legpress,2:t=>pernaSent(t),16:t=>pernaSent(t,1),4:t=>puxador(t),23:t=>puxador(t,1),13:t=>scott(t),35:t=>scott(t,1),33:t=>rosca(t),34:t=>rosca(t,1),10:t=>adab(t),15:t=>adab(t,1),
3:t=>{const q=[252,300],j=[165,305],g=mix(180,66,t),tor=P(j,g,L.pe),rol=P(tor,g-90,20),p=pessoa({q,g:3,gc:24,m:[372,372],c:[340,334],j,t:tor,gp:g+58});
 return cena(torre(60,322,64,130,tr(t,9))+base(86,380)+barra([196,350],[196,452],14)+barra([330,350],[330,452],14)+barra([160,318],rol,10,K.m2)+p.atras+almo([176,336],[350,330],20)+p.meio+barra([345,346],[374,376],8)+disco([162,312],12,K.m2)+disco(rol,15)+p.braco,240,180)},
5:t=>{const q=[190,348],m=mix([240,292],[300,282],t),p=pessoa({q,g:97,gc:91,m,t:[282,435]});
 return cena(torre(64,140,66,312,tr(t,70))+base(90,400)+barra([364,446],[m[0]+16,m[1]+18],12,K.m2)+barra([m[0]+16,m[1]+18],m,9)+p.atras+encosto(q,97)+assento(q,50)+pe1(q,10)+p.meio+pega(m)+p.braco,240,180)},
6:t=>{const q=[196,348],m=mix([300,282],[232,296],t),p=pessoa({q,g:84,gc:86,m,t:[284,435]});
 return cena(torre(384,150,66,302,tr(t,70))+base(170,440)+barra([352,446],m,12,K.m2)+barra([300,452],[262,322],12)+p.atras+assento(q,46)+pe1(q,10)+p.meio+almo([252,262],[250,322],18)+pega(m)+p.braco,270,180)},
7:t=>{const q=[226,348],m=mix([252,238],[232,150],t),p=pessoa({q,g:93,gc:91,m,t:[312,435]});
 return cena(torre(64,130,66,322,tr(t,80))+base(90,340)+barra([150,262],[150,452],12)+barra([150,262],m,12,K.m2)+disco([150,262],12,K.m2)+p.atras+encosto(q,93)+assento(q,50)+pe1(q,10)+p.meio+pega(m,0)+p.braco,240,180)},
8:t=>{const y=322,x=256,pos=s=>mix([x+s*128,y-82],[x+s*13,y-70],t),el=s=>mix([x+s*86,y-70],[x+s*60,y-50],t),p=frontal({y,j:[34,y+44],t:[36,412],m:[pos(-1),pos(1)],c:[el(-1),el(1)]});
 const al=s=>{const m=pos(s),top=[x+s*mix(96,30,t),112];return barra([x+s*58,104],top,11,K.m2)+barra(top,[m[0]+s*8,m[1]-46],11,K.m2)+barra([m[0]+s*8,m[1]-46],[m[0]+s*4,m[1]+14],9,K.est)};
 return cena(`<rect x="216" y="80" width="80" height="250" rx="10" fill="${K.m1}" stroke="${K.lin}" stroke-width="3"/>`+barra([180,104],[332,104],14)+base(176,336)+barra([256,380],[256,452],18)+almo([256,210],[256,310],72)+almo([212,y+34],[300,y+34],22)+p.corpo+p.pernas+al(-1)+al(1)+p.bracos)},
9:t=>{const q=mix([242,268],[188,362],t),o=mix([246,180],[238,287],t),g=ang(q,o),by=o[1]-9,bx=232,m=[bx+10,by+2],c=[bx-12,by+50];
 const p=pessoa({q,g,gc:mix(90,82,t),m,c,m2:[bx+18,by+1],c2:[bx-2,by+50],t:[244,435],t2:[258,434]});
 return cena(base(150,400)+barra([bx,60],[bx,452],12)+barra([386,60],[386,452],12)+barra([bx,60],[386,60],12)+[150,220,290,360].map(y=>disco([386,y],5,K.m3)).join('')+disco([bx,by],46)+p.atras+p.meio+disco([bx,by],10,K.m3)+p.braco,270,170)},
11:(t,fig)=>esteira(t,fig),
12:f=>{const q=[214,250],cr=[272,376],pd=k=>[cr[0]+30*C(f+k),cr[1]+30*S(f+k)],an=k=>{const a=pd(k);return[a[0]-14,a[1]-19]},m=[330,236],p=pessoa({q,g:68,gc:80,m,c:[284,208],t:an(0),t2:an(.5)});
 return cena(base(170,390)+barra([222,290],[240,440],12)+barra([240,440],[350,430],14)+barra([350,440],[330,250],12)+barra([330,250],[346,232],10)+almo([322,204],[346,212],18)+disco([346,400],42)+almo([188,284],[236,284],16)+barra(cr,pd(.5),8,K.m2)+p.atras+barra([pd(.5)[0]-12,pd(.5)[1]],[pd(.5)[0]+12,pd(.5)[1]],6)+disco(cr,18,K.m2)+p.meio+barra(cr,pd(0),8,K.m2)+barra([pd(0)[0]-12,pd(0)[1]],[pd(0)[0]+12,pd(0)[1]],6)+p.braco,270,170)},
14:t=>{const q=[206,268],o=P(q,84,90),c=P(o,-82,60),g=mix(50,-74,t),m=P(c,g,L.an),p=pessoa({q,g:84,gc:86,m,c,c2:[c[0]+8,c[1]],m2:P([c[0]+8,c[1]],g,L.an),t:[200,435],t2:[222,434]});
 return cena(torre(350,70,70,382,tr(t,80))+barra([385,66],[300,66],12)+base(340,436)+bolinha([300,78],12)+cabo([300,90],[m[0]+5,m[1]-2])+p.atras+p.meio+barra([m[0]-2,m[1]+6],[m[0]+14,m[1]-6],9,K.m2)+p.braco,280,170)},
17:t=>{const T=[322,396],q=P(P(T,118,mix(166,82,t)),208,mix(8,40,t)),o=P(q,118,90),m=P(o,40,34),p=pessoa({q,g:118,gc:108,m,c:P(m,-62,52),t:T,gp:22}),pa=P(T,-68,24);
 return cena(base(100,420)+barra([140,90],[318,446],14,K.m2)+barra([120,100],[120,452],12)+disco(P(P(q,118,60),208,52),36)+p.atras+encosto(q,118,-12,108)+p.meio+almo(P(pa,202,30),P(pa,22,52),10)+barra(P(pa,-68,6),[350,446],12)+almo(P(o,118,18),P(P(o,118,18),28,28),13)+p.braco,256,190)},
18:t=>{const B=[302,424],th=mix(16,-34,t),tor=ponta(B,th),q=[190,352],j=ik(q,tor,L.cx,L.pe,-1),pd=[j[0]-12,j[1]-28],p=pessoa({q,g:88,gc:88,m:[pd[0]+16,pd[1]-14],t:tor,gp:th});
 return cena(base(150,410)+barra([388,446],[pd[0]+6,pd[1]-8],12,K.m2)+disco(mix([350,350],[346,342],t),32)+p.atras+assento(q,40)+pe1(q,10)+p.meio+barra([298,436],[330,436],18)+almo([pd[0]-16,pd[1]+2],[pd[0]+16,pd[1]],20)+barra([pd[0]+14,pd[1]-2],[pd[0]+18,pd[1]-22],8)+p.braco,270,170)},
19:t=>{const B=[246,418],th=mix(18,-38,t),tor=ponta(B,th),q=[tor[0]+6,tor[1]-171],o=P(q,90,90),p=pessoa({q,g:90,gc:90,m:[o[0]+66,o[1]+8],t:tor,gp:th});
 return cena(torre(352,110,70,342,tr(t,34))+base(180,440)+p.atras+barra([372,o[1]-12],[o[0]-6,o[1]-20],12,K.m2)+p.meio+barra([238,432],[282,432],22)+almo([o[0]-18,o[1]-20],[o[0]+18,o[1]-20],16)+barra([o[0]+64,o[1]-14],[o[0]+66,o[1]+10],8)+p.braco,280,170)},
20:t=>{const A=[160,290],q=mix([232,362],[255,312],t),g=ang(q,A),h=P(q,g-90,36),p=pessoa({q,g,gc:mix(128,140,t),m:[h[0]+10,h[1]-12],c:[mix(200,212,t),mix(330,300,t)],t:[338,406]});
 return cena(base(90,400)+barra([120,330],[120,452],13)+barra([318,434],[318,450],11)+barra([376,434],[376,450],11)+almo([300,430],[392,430],12)+barra([150,440],[h[0],h[1]],11,K.m2)+disco([h[0]-4,h[1]-2],42)+p.atras+almo([118,262],[152,338],22)+p.meio+almo([h[0]-13,h[1]+2],[h[0]+13,h[1]],20)+pega([h[0]+10,h[1]-14],90,12)+p.braco,246,180)},
21:t=>{const q=[226,274],a=mix(-84,-142,t),j=P(q,a+5,L.cx),tor=P(j,a-8,L.pe),p=pessoa({q,g:66,gc:76,m:[346,238],c:[300,226],j,t:tor,t2:[240,435],gp:a+78});
 return cena(torre(372,90,68,362,tr(t,70))+base(350,446)+barra([372,238],[350,238],9)+cabo([374,430],[tor[0]+6,tor[1]-6])+bolinha([372,430],12)+braco(p.o,[300,226],[346,238],1)+perna(q,ik(q,[240,435],L.cx,L.pe,-1),[240,435],0,1)+p.meio+barra(P(tor,a+90,9),P(tor,a-90,9),9,K.blu)+p.braco,256,180)},
22:t=>{const q=[168,356],g=mix(80,98,t),m=mix([288,308],[206,322],t),p=pessoa({q,g,gc:88,m,t:[316,384],gp:62});
 return cena(torre(392,120,66,332,tr(t,80))+base(110,440)+cabo([394,306],[m[0]+12,m[1]])+bolinha([390,306],12)+almo([140,394],[236,394],18)+barra([170,404],[170,452],13)+barra([230,402],[360,440],12)+p.atras+p.meio+almo([326,416],[358,356],10)+pega([m[0]+8,m[1]],90,11)+p.braco,262,190)},
24:t=>{const q=[190,270],g=mix(76,82,t),o=P(q,g,90),a=mix(24,-66,t),c=P(o,a-6,L.br),m=P(c,a+6,L.an),p=pessoa({q,g,gc:84,m,c,t:[188,435],t2:[208,434]});
 return cena(torre(372,66,70,386,tr(t,90))+base(350,446)+barra([400,62],[344,62],12)+bolinha([344,74],12)+cabo([344,86],[m[0]+4,m[1]-4])+p.atras+p.meio+barra([m[0]-4,m[1]+6],[m[0]+14,m[1]-6],9,K.m2)+p.braco,280,170)},
25:t=>{const y=mix(222,170,t),q=[226,y+90],j=[240,y+176],tor=P(j,190,L.pe),m=[258,118],p=pessoa({q,g:90,gc:mix(86,94,t),m,j,t:tor,gp:262});
 return cena(base(160,420)+barra([366,70],[366,452],16)+barra([366,92],[256,92],12)+barra([256,92],[256,122],9)+barra([366,j[1]+32],[190,j[1]+32],12,K.m2)+torre(384,220,54,232,tr(t,50))+p.atras+p.meio+almo([182,j[1]+26],[262,j[1]+26],16)+pega(m,20,15)+p.braco,280,170)},
26:t=>{const q=[226,346],g=mix(52,112,t),m=P(P(q,g,66),g-90,26),c=P(P(q,g,44),g-90,34),al=P(P(q,g,82),g+90,36),p=pessoa({q,g,gc:mix(62,100,t),m,c,t:[318,426],gp:14});
 return cena(torre(64,150,66,302,tr(t,60))+base(90,390)+barra([212,366],al,12,K.m2)+barra([350,440],[330,452],10)+p.atras+assento(q,52)+pe1(q,14)+almo([306,446],[364,434],9)+p.meio+disco([214,370],12,K.m2)+disco(al,17)+p.braco,240,180)},
27:t=>{const q=[290,344],o=[200,344],m=mix([212,236],[218,304],t),c=ik(o,m,L.br,L.an,1),p=pessoa({q,g:180,gc:176,m,c:t>.0?mix([216,288],[238,366],t):[216,288],t:[352,435]});
 return cena(barra([130,60],[130,452],12)+barra([218,60],[218,452],12)+barra([130,60],[218,60],12)+base(110,400)+barra([300,390],[300,452],13)+barra([180,390],[180,452],13)+disco([m[0]+4,m[1]-2],46)+p.atras+almo([146,378],[320,378],18)+p.meio+disco([m[0]+4,m[1]-2],10,K.m3)+p.braco,256,180)},
28:t=>{const y=268,x=256,m=s=>mix([x+s*128,y-66],[x+s*13,y-30],t),c=s=>mix([x+s*88,y-60],[x+s*62,y-42],t),p=frontal({y,j:[25,y+86],t:[27,426],m:[m(-1),m(1)],c:[c(-1),c(1)]});
 const T=s=>`<rect x="${s<0?34:430}" y="70" width="48" height="382" rx="8" fill="${K.m1}" stroke="${K.lin}" stroke-width="3"/>`+[0,1,2,3].map(i=>`<rect x="${s<0?42:438}" y="${F(400-i*13-tr(t,80))}" width="32" height="10" rx="2" fill="${K.blu}" stroke="${K.lin}" stroke-width="1.6"/>`).join('')+bolinha([x+s*168,96],12)+cabo([x+s*168,96],m(s));
 return cena(barra([58,66],[454,66],14)+T(-1)+T(1)+p.pernas+p.corpo+p.bracos+pega(m(-1),90,9)+pega(m(1),90,9),256,120)},
29:t=>{const y=322,x=256,m=s=>mix([x+s*24,y-84],[x+s*136,y-78],t),c=s=>mix([x+s*46,y-72],[x+s*90,y-74],t),p=frontal({y,costas:1,j:[40,y+46],t:[42,412],m:[m(-1),m(1)],c:[c(-1),c(1)]});
 const al=s=>{const n=m(s);return barra([x+s*54,104],[n[0],n[1]-44],11,K.m2)+barra([n[0],n[1]-44],[n[0],n[1]+10],9,K.est)};
 return cena(torre(206,66,100,250,tr(t,60))+barra([196,104],[316,104],13)+base(176,336)+barra([256,372],[256,452],18)+al(-1)+al(1)+almo([256,232],[256,282],60)+p.pernas+p.bracos+almo([212,y+34],[300,y+34],22)+p.corpo)},
30:t=>{const y=322,x=256,a=s=>mix(-70,6,t),m=s=>{const o=[x+s*37,y-84],g=a(),v=P(o,g,112);return[x+s*(v[0]-o[0]+37)*1,v[1]]},c=s=>{const o=[x+s*37,y-84],v=P(o,a()-5,60);return[x+s*(37+v[0]-o[0]),v[1]]};
 const p=frontal({y,j:[38,y+44],t:[40,412],m:[m(-1),m(1)],c:[c(-1),c(1)]}),L1=s=>barra([x+s*50,y-100],[c(s)[0],c(s)[1]-14],11,K.m2)+barra([x+s*50,y-100],[x+s*mix(118,112,t),mix(262,172,t)],11,K.m2)+disco([x+s*mix(118,112,t),mix(262,172,t)],28);
 return cena(barra([256,150],[256,452],20)+base(176,336)+barra([206,y-100],[306,y-100],13)+L1(-1)+L1(1)+almo([256,212],[256,310],70)+almo([212,y+34],[300,y+34],22)+p.corpo+p.pernas+p.bracos+almo([c(-1)[0]-12,c(-1)[1]+(-13)],[c(-1)[0]+14,c(-1)[1]-13],11)+almo([c(1)[0]-14,c(1)[1]-13],[c(1)[0]+12,c(1)[1]-13],11))},
31:t=>{const y=268,x=236,o=[x-37,y-84],g=mix(-100,-182,t),c=P(o,g,60),m=P(c,g-(t<.5?-4:6),54),p=frontal({x,y,j:[25,y+86],t:[27,426],m:[m,[x+58,y+16]],c:[c,[x+60,y-34]]});
 return cena(torre(380,90,68,362,tr(t,80))+base(362,450)+bolinha([378,430],12)+p.pernas+p.corpo+cabo([372,426],m)+p.bracos+pega(m,g+90,10),256,170)},
32:t=>{const q=[186,270],g=mix(86,92,t),m=mix([298,176],[232,152],t),c=mix([246,180],[176,138],t),p=pessoa({q,g,gc:90,m,c,t:[180,435],t2:[206,434]});
 return cena(torre(372,80,70,372,tr(t,70))+base(350,446)+cabo([372,150],[m[0]+20,m[1]])+bolinha([370,150],12)+p.atras+p.meio+barra([m[0]-8,m[1]+9],[m[0]+20,m[1]-1],6,'#e8d9b8')+p.braco,276,170)},
36:t=>{const q=[268,272],g=78,o=P(q,g,90),c=P(o,mix(66,48,t),60),m=P(c,mix(176,46,t),54),p=pessoa({q,g,gc:84,m,c,t:[214,432],t2:[320,435]});
 return cena(torre(66,90,70,362,tr(t,80))+base(50,170)+cabo([138,230],[m[0]-6,m[1]+2])+bolinha([140,230],12)+p.atras+p.meio+barra(P(m,ang(c,m)+90,14),P(m,ang(c,m)-90,14),6,'#e8d9b8')+p.braco,256,190)},
37:t=>{const q=[206,348],m=mix([236,284],[230,362],t),p=pessoa({q,g:95,gc:91,m,t:[296,435]});
 return cena(torre(64,140,66,312,tr(t,60))+base(90,340)+barra([150,mix(250,320,t)+30],[m[0],m[1]],12,K.m2)+barra([150,230],[150,452],12)+p.atras+encosto(q,95)+assento(q,50)+pe1(q,10)+p.meio+pega(m,0)+p.braco,240,180)},
38:t=>{const q=[206,348],g=mix(97,50,t),o=P(q,g,90),m=P(o,g-22,40),c=P(o,g-82,44),al=P(P(q,g,62),g-90,44),p=pessoa({q,g,gc:mix(92,36,t),m,c,t:[298,426],gp:10});
 return cena(torre(64,140,66,312,tr(t,70))+base(90,350)+barra([150,200],[150,452],12)+barra([150,200],P(o,g,64),10,K.m2)+barra(P(o,g,64),m,10,K.m2)+p.atras+encosto(q,97)+assento(q,50)+pe1(q,10)+p.meio+disco([312,404],13)+pega(m,g,12)+p.braco,240,180)},
39:t=>{const q=[190,352],g=mix(72,18,t),o=P(q,g,90),m=P(o,g-30,42),c=P(o,g-88,50),j=[206,432],p=pessoa({q,g,gc:mix(62,-8,t),m,c,j,t:[124,436],gp:208});
 return cena(torre(380,70,68,382,tr(t,80))+base(360,450)+barra([410,66],[340,66],12)+bolinha([340,78],12)+cabo([340,90],m)+almo([104,456],[240,456],8)+p.atras+p.meio+barra(P(m,g+70,12),P(m,g-110,14),6,'#e8d9b8')+p.braco,256,190)},
40:f=>{const q=[226,262+4*C(2*f)],an=k=>[242+46*C(f+k),408+17*S(f+k)],h=k=>[318-24*C(f+k),212],p=pessoa({q,g:86,gc:88,m:h(0),m2:h(.5),t:an(0),t2:an(.5)});
 const pd=k=>{const a=an(k);return barra([a[0]-16,a[1]+24],[a[0]+42,a[1]+24],9,K.est)},al=k=>barra([348,330],h(k),9,K.m2)+barra([348,330],[an(k)[0]+40,an(k)[1]+24],9,K.m2);
 return cena(base(110,410)+disco([134,410],38)+barra([350,446],[350,180],13)+almo([342,160],[362,190],20)+al(.5)+pd(.5)+p.atras+pd(0)+p.meio+al(0)+disco([348,330],10,K.m3)+p.braco,260,180)},
41:f=>{/* o pé desce junto com o degrau e depois sobe dois */const dx=46,dy=34,an=k=>{const u=(f+k)%1;if(u<.5){const v=u*2;return[262-dx*v,386+dy*v]}const v=(u-.5)*2,e=v*v*(3-2*v);return[262-dx*(1-e),386+dy*(1-e)-26*Math.sin(Math.PI*v)]},sh=(f*2)%1;
 const q=[226,238],p=pessoa({q,g:80,gc:86,m:[330,216],c:[278,212],t:an(0),t2:an(.5)});let d='';for(let i=3;i>=-1;i--){const x=290+(i-sh)*dx-38,y=405-(i-sh)*dy;if(y<444&&x<392)d+=`<path d="M${F(x-8)} ${F(y)}H${F(Math.min(400,x+dx+6))}V${F(Math.min(448,y+dy+8))}H${F(x-8)}Z" fill="${K.m3}" stroke="${K.lin}" stroke-width="3"/>`}
 return cena(d+barra([188,450],[404,450],14)+barra([400,446],[400,200],14)+barra([400,212],[326,212],10)+almo([398,168],[408,200],22)+p.atras+p.meio+p.braco,280,170)},
42:t=>{const q=[mix(232,158,t),378],g=mix(64,106,t),m=mix([372,322],[198,336],t),p=pessoa({q,g,gc:mix(78,96,t),m,t:[324,386],gp:48});
 return cena(barra([96,424],[400,424],13)+barra([110,424],[110,452],12)+barra([400,424],[400,452],12)+disco([420,366],46)+barra([424,320],[440,270],9)+almo([430,256],[452,270],16)+cabo([398,340],[m[0]+10,m[1]])+almo([q[0]-24,414],[q[0]+26,414],12)+p.atras+p.meio+almo([334,420],[368,374],9)+pega([m[0]+8,m[1]],90,10)+p.braco,266,200)}
};
/* estes giram sem parar, em vez de ir e voltar */
const CICLO={11:[1.15,.7],12:[1.1,.9],40:[1.5,1.2],41:[1.9,1.5]};
