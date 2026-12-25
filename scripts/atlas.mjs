// Run from the repo root with node scripts/atlas.mjs. Sharp ships with Next.
// White is the unprinted ground; CSS multiplies it into the paper.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
mkdirSync('public/atlas', { recursive: true });
let seed = 1591;
const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
const { sin, cos, sqrt, PI } = Math;
const tau = PI * 2;
const ink = '#0a0a0a', white = '#fff', shade = 'url(#cut)', none = 'none';
let art = '';
const add = s => { art += s; };
const group = (x,y,a=0,scale=1) => add('<g transform="translate('+x+' '+y+') rotate('+a+') scale('+scale+')">');
const end = () => add('</g>');
const path = (d, w=1, fill=none, stroke=ink, extra='') =>
  add('<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+w+'" fill="'+fill+'" '+extra+'/>');
const ellipse = (x,y,r,h=r,f=none,w=1.5,c=ink,attr='') =>
  add('<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+h+'" fill="'+f+'" stroke-width="'+w+'" stroke="'+c+'" '+attr+'/>');
const dot = (x,y,r,c=ink) => ellipse(x,y,r,r,c,0,none);
const line = (x,y,u,v,w=1,c=ink) => path('M'+x+' '+y+'L'+u+' '+v,w,none,c);
const dash = 'stroke-dasharray="8 3 1 3"';
function star(x,y,r,c=ink) {
  group(x,y,0,r/10);
  path('M0 -12Q1 -1 9 0Q1 1 0 12Q-1 1 -9 0Q-1 -1 0 -12',.6,c,c);
  line(-4,-4,4,4,.6,c); line(4,-4,-4,4,.6,c); end();
}
function sky(n=150) {
  for(let i=0;i<n;i++){
    const a=rand()*tau, r=sqrt(rand());
    const x=300+282*r*cos(a),y=210+192*r*sin(a);
    if(i%19) dot(x,y,rand()**3*1.2+.35);
    else star(x,y,3+rand()*6);
  }
}
function arc(x,y,r,a,b,w=1,c=ink) {
  path('M'+[x+r*cos(a),y+r*sin(a)]+'A'+[r,r,0,0,1,x+r*cos(b),y+r*sin(b)],w,none,c);
}
function halo(x,y,r,n=140) {
  for(let i=0;i<n;i++){
    const a=rand()*tau,d=r+rand()**2*r*.46;
    arc(x,y,d,a,a+rand()**3*.7,.25+rand()*.65);
  }
  for(let i=0;i<n*5;i++){
    const a=rand()*tau,d=r+rand()**3*r*.7;
    dot(x+cos(a)*d,y+sin(a)*d,.28+rand()*.64);
  }
}
async function print(name,width=640,quality=54) {
  const hero=name==='exit';
  const vb=hero?'0 0 2400 1200':'0 0 600 420';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" width="'+width*2+'" height="'+width*(hero?1:1.4)+'" stroke-linecap="round" stroke-linejoin="round">'+
    '<defs><pattern id="cut" width="3.4" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="4" height="5" fill="white"/><path d="M1 0V5" stroke="black" stroke-width="1.45"/></pattern></defs>'+
    '<rect width="100%" height="100%" fill="white"/>'+art+'</svg>';
  const result=await sharp(Buffer.from(svg)).resize(width).webp({quality,effort:6}).toFile('public/atlas/'+name+'.webp');
  console.log(name,result.size);
  art='';
}

// The exit is the same family of orbits as fall/plate, seen in silhouette.
// Continue the left wing beyond the trim; reserve the inner ring for white cuts.
for(let i=0;i<1800;i++) {
  const x=rand()*2400,y=rand()*1200;
  if(i%54) dot(x,y,.38+rand()**3*1.8); else star(x,y,4+rand()*12);
}
group(1776,588,-15);
halo(0,0,276,950);
dot(0,0,276,ink);
ellipse(0,0,271,271,none,1.8,white);
for(let i=0;i<250;i++){
  const a=rand()*tau;
  arc(0,0,268-rand()**3*21,a,a+.36*rand(),rand()*1.45,white);
}
function orbit(x,t,k) {
  if(k===0)return (.1+t*.32)/sqrt(1+x*x*.78)+t*.16-.016*x;
  const d=1.036+.45*t*(k===1?1:.46), u=d*d-.94*x*x;
  return -k*(sqrt(.5*(u+sqrt(u*u+.56)))+t*.12+.008*x);
}
for(const k of [-1,1,0]){
  for(let i=0;i<660;i++){
    const t=rand()**1.65, start=i<75?-7.3:rand()*10-7;
    const length=i<75?10.5:.08+rand()**2*2.6, phase=rand()*tau;
    const y=x=>276*(orbit(x,t,k)+.012*sin(x*3+t*13)+.005*sin(7*x+phase)+.003*sin(x*17+phase));
    let d='';
    for(let x=start;x<start+length;x+=.025) d+=(d?'L':'M')+(276*x).toFixed(1)+' '+y(x).toFixed(1);
    path(d,(.6+rand()**2*3.5)*(1-.53*t),none, i%6===0?white:ink);
    if(!k && i%3===0) path(d,.6+rand()*1.5,none,white);
    if(i%10===0)for(let j=0;j<18;j++){
      const x=start+j*.013;
      line(276*x,y(x),276*x+8,y(x+.03)+14,.9,i%3?ink:white);
    }
  }
  for(let i=0;i<11500;i++){
    const x=rand()*10-7,t=rand()**2, y=orbit(x,t,k)+(rand()-.5)*rand()**3*.83;
    dot(x*276,y*276,.4+rand()**2*1.75,x*x+y*y<1?white:ink);
  }
}
end();
await print('exit',1560,52);

// Curved parallel cuts deepen towards the unlit limb. Reverse the burin
// inside the shadow and pick small crater lips out of it.
function globe(x,y,r,craters=false) {
  group(x,y,-31,r/100);
  dot(0,0,100,white);
  path('M-100 0A100 100 0 0 0 100 0Q0 117 -100 0',1,ink);
  for(let i=-23;i<34;i++) {
    const h=i*2.45, dx=sqrt(10000-h*h);
    path('M'+[-dx,h]+'Q'+[0,h+dx*.92,dx,h],Math.max(.55,1.2+i*.048),none,ink);
  }
  for(let i=0;i<1650;i++){
    const a=rand()*tau,d=rand()**.38*98;
    dot(cos(a)*d,sin(a)*d,rand()*1.4,sin(a)*d>45?white:ink);
  }
  if(craters)for(let i=0;i<38;i++){
    const a=rand()*tau,d=rand()*80,u=d*cos(a),v=d*sin(a),s=1+rand()**3*14;
    ellipse(u,v,s,s*.69,shade,1.4);
    path('M'+[u-s,v]+'q'+[s*.7,-s*.86,2*s,0]+'q'+[-s,-s*1.5,-2*s,0],1,ink);
    ellipse(u,v,s+2,s*.69+2,none,1,white);
  }
  ellipse(0,0,100,100,none,3); end();
}
function cog(x,y,r,n=28) {
  group(x,y);
  for(let i=0;i<n;i++){
    group(0,0,i*360/n);
    path('M-4 '+(-r+2)+'l1 -8h6l1 8',1,ink);
    end();
  }
  for(const s of [0,2,6,9]) ellipse(0,0,r-s,r-s,s===0?shade:s===9?white:none,1.6);
  for(let i=0;i<6;i++){
    group(0,0,i*60);
    path('M-5 0L-3 '+(9-r)+'h6L5 0Z',1.7,shade);
    end();
  }
  dot(0,0,10);dot(0,0,6,white);dot(0,0,4);end();
}
// Turned metal, with a thin reflected highlight and an irregular knurled rim.
function tube(x,y,len,r){
  group(x,y);
  path('M0 '+(-r)+'h'+len+'v'+2*r+'H0Z',2,white);
  for(let j=0;j<r*1.3;j++){
    const h=r*cos(j*PI/(r*1.3));
    if(h>-r*.48||h<-r*.75)line(0,h,len,h,h>0?1.45:.66);
  }
  for(const u of [0,len-8]){
    path('M'+[u,-r-2]+'h8v'+(2*r+4)+'h-8Z',2,shade);
    line(u+2,-r,u+2,r,1.5);
  }
  end();
}

// Survey craft: section through a pressure hull, with the construction
// ellipses retained to the left and the finished observation blister at right.
sky();
group(298,206,-16);
for(const y of [-99,0,99])path('M-255 '+y+'h510',.85,none,ink,dash);
for(const x of [-172,-112,-48,0,110,172])path('M'+x+' -143v286',.8,none,ink,dash);
for(const side of [-1,1]){
  group(-49,side*105,side*11);
  tube(-30,-side*24,18,6);
  path('M-112 -25H68L85 24H-95Z',2,white);
  for(let i=0;i<21;i++)line(-110+i*8.8,-24,-94+i*8.8,23,i%5?.94:3);
  for(let i=0;i<6;i++)line(-109+i*3,-21+i*8,68+i*3,-21+i*8,1);
  end();
}
tube(-205,0,48,14);
ellipse(-204,0,9,27,shade);
path('M-177 0Q-141 -84 -29 -84H83C203 -84 204 84 83 84H-29Q-141 84 -177 0Z',3,white);
for(let i=0;i<12;i++){
  const x=-168+i*13,h=sqrt(1-((x+22)/154)**2)*83;
  ellipse(x,0,h*.32,h,none,i%3?.75:2);
}
for(let i=-3;i<=3;i++)path('M-177 0Q-140 '+(28*i)+' -23 '+(28*i),1);
tube(-149,0,80,12);cog(-84,0,23,15);
tube(-48,0,36,47);tube(-14,0,102,83);
for(let i=0;i<3;i++){
  const x=6+i*31;
  dot(x,0,14);dot(x,0,11,white);dot(x,0,9);dot(x-3,-3,3,white);
}
for(const y of [-68,68])for(let x=-7;x<83;x+=7)dot(x,y,1.6,white);
ellipse(88,0,22,84,shade,2);
path('M88 -80C193 -81 205 80 88 80Q129 0 88 -80Z',3,ink);
for(let i=-9;i<=9;i++){
  const y=i*8;
  line(112-y*y*.003,y,167-y*y*.009,y,1.3,white);
}
path('M100 -72Q171 -21 112 72M99 -77Q204 -9 107 76',3,none,white);
tube(164,0,22,10);line(186,0,232,0,2);dot(233,0,4);
end();await print('product-design-and-build');

sky();halo(300,175,80,74);
for(const r of [79,135,191,255])ellipse(300,180,r,r*.34,none,1,ink,dash);
for(let i=0;i<6;i++)ellipse(300,365-i*5,122-i*6,18, i%2?white:ink,2);
path('M220 337Q293 327 279 252H321Q307 327 380 337Q300 367 220 337Z',3,shade);
for(let j=0;j<4;j++)ellipse(300,277-j*8,32+j*8,7,j%2?white:ink);
group(300,209);add('<g transform="scale(1 .52)">');
cog(0,0,101,54);cog(-157,0,50);cog(151,-11,44);cog(95,110,38);end();end();
for(const [x,y,r,h] of [[143,116,33,208],[451,76,43,204],[300,143,65,220],[395,214,24,268],[62,207,14,245],[528,177,19,220]]){
  line(x,h,300,218,6);line(x,h,300,218,2,white);
  line(x,y,x,h,5);line(x,y,x,h,1,white);
  ellipse(x,h,11,4,shade);halo(x,y,r,30);globe(x,y,r);
}
await print('systems-and-integrations');

sky();halo(468,114,61,85);
for(const [x,y] of [[139,388],[339,391],[242,366]]){
  path('M228 214L'+[x-6,y]+'h12L252 214Z',2.6,shade);
  line(240,222,x+2,y-5,2);
}
cog(240,223,34);dot(240,223,16);dot(240,223,8,white);
group(254,191,-23);
tube(-200,0,61,10);tube(-148,0,77,18);tube(-81,0,107,26);tube(5,0,154,38);
tube(130,0,36,44);ellipse(166,0,14,44,ink,2);ellipse(167,0,9,37,shade);
for(const y of [-40,40])path('M171 '+y+'h114',1,none,ink,dash);
ellipse(222,0,17,48,shade,2);
ellipse(229,0,17,48,white,3);
ellipse(229,0,13,42,ink,2);
path('M221 14Q221 -34 234 -34M222 20l1 5',3,none,white);
for(let i=0;i<7;i++)arc(220,0,57+i*4,-1.2,-.83,.8);
for(let i=-4;i<=4;i++)line(130,6*i,139,6*i-3,.9,white);
end();await print('digital-modernization');

sky();halo(198,100,56,58);
star(501,45,23);halo(501,45,31,46);
path('M75 211L501 45L197 99',1,none,ink,dash);
group(200,90,-17);
for(let r=279;r>=236;r-=3)arc(0,0,r,.42,1.78,r===279||r===237?3:.85);
for(let i=0;i<=130;i++){
  const a=.42+i*.01045,r=i%10?i%5?267:259:245;
  line(r*cos(a),r*sin(a),278*cos(a),278*sin(a),i%5?.94:2);
}
for(const a of [27,59,98]){
  group(0,0,a);
  tube(0,0,a===59?289:246,9);
  if(a===59){cog(265,0,25);tube(277,0,36,11);}
  end();
}
for(const r of [119,129,178,181])arc(0,0,r,.48,1.71,3);
cog(0,0,31,24);
tube(-24,-33,56,11);
end();
group(173,172,-21);tube(-98,0,39,11);tube(-62,0,104,19);
tube(25,0,24,24);ellipse(49,0,6,24,ink);end();
group(326,123,-7);tube(-14,0,32,31);end();
await print('fractional-product-ownership');

sky();
for(const [x,y,r] of [[162,148,83],[447,113,64]]){
  halo(x,y,r,129);globe(x,y,r,true);
}
for(const [x,y,a] of [[250,85,-12],[364,199,165]]){
  group(x,y,a);path('M0 0Q54 -26 112 0',1.7,none,ink,dash);path('M112 0l-20 -2 6 -3 -1 -7Z',1,ink);end();
}
for(let i=0;i<29;i++){
  const y=257+i*4.3;
  let x=25+rand()*27;
  while(x<550){
    let d='';
    const limit=Math.min(x+rand()*150+10,565-rand()*16);
    for(;x<limit;x+=2){
      const h=sin(x/39+i*.063)*19+sin(x/14+i*.19)*5;
      d+=(d?'L':'M')+[x,y+h*(1-i/31)+rand()*.9];
    }
    path(d,.45+rand()**2*2.4);
    x+=rand()*9;
  }
}
await print('platform-transformation',595,49);

// A field notebook sheds its lines into a fanned deck.
sky(300);
group(134,198,-16);
for(let i=4;i>=0;i--){
  path('M'+[-87-i*2,-131+i*2]+'q100 -7 173 8v248q-94 -12 -173 0Z',1.9,white);
}
line(-66,-127,-66,120);
for(let i=0;i<20;i++){
  if(i===2||i===9)continue;
  const y=-111+i*11;
  for(let x=-55;x<68-i*2;){
    const l=6+rand()*22;
    let d='M'+[x,y];
    for(let k=0;k<l;k+=3)d+='l3 '+(-rand()*7)+' -1 '+(rand()*2+1)+' 2 1';
    path(d,1.35);x+=l*1.42+7;
  }
}
end();
for(let i=0;i<460;i++){
  const t=rand(),x=161+242*t,y=187+sin(5*t)*62+(rand()-.5)*(229-170*t);
  line(x,y,x+rand()**4*11,y+cos(t*5)*rand()*6,.5+rand()*1.7);
}
for(let i=0;i<6;i++){
  group(377+i*12,213+i*4,i*10-20);
  path('M-90 -112Q-90 -119 -83 -119H83Q90 -119 90 -112V112Q90 119 83 119H-83Q-90 119 -90 112Z',3,white);
  path('M-84 -113H84V113H-84Z',1.5);
  path('M-80 -109H80V109H-80Z',.7);
  star(-65,-92,7); star(65,92,7);
  end();
}
group(437,233,30);
halo(0,0,45,82);globe(0,0,42,true);
for(let i=0;i<5;i++)path('M-74 -6C-96 38 96 22 74 -6',1.2,none,ink,'transform="translate(0 '+(i*2)+')"');
end();
await print('deck',665,53);

// Approach: four successive observations on one plotted path.
sky(210);
group(300,210,-19);
for(let i=0;i<3;i++)ellipse(0,0,270+i*5,85+i*5,none,1,ink,dash);
for(const [x,y,r] of [[-249,33,25],[-126,-75,44],[76,-82,60],[232,44,36]]){
  halo(x,y,r,42);globe(x,y,r,true);
}
star(0,0,28);halo(0,0,28,40);end();
await print('observations',920,78);

for(let i=0;i<465;i++){
  const x=rand()*600,y=rand()*420;
  if(i%53)dot(x,y,.25+rand()**2*1.1);else star(x,y,3+rand()*5);
}
await print('stars',600,63);
