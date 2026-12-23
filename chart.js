// The charts. Coastlines are drawn the way old engraved charts were: one ink outline with fine water lines following it out to sea.
{
const merc=y=>Math.log(Math.tan(Math.PI/4+y*Math.PI/360))*180/Math.PI;
const SEA=[226,228,226],LAND='#efeee9',INK=[44,50,56],F='"Old Standard",Georgia,serif';
const mixc=a=>`rgb(${SEA.map((s,i)=>Math.round(s+(INK[i]-s)*a)).join()})`,sea=mixc(0);
let geo=null;
const unpack=()=>{if(geo)return geo;const L=window.LAND,mk=(arr,q,close,keep)=>{const p=new Path2D;for(const s of arr){const v=s.split(' ');let x=0,y=0;const pts=[];for(let i=0;i<v.length;i+=2){x+=+v[i];y+=+v[i+1];pts.push([x/q,y/q])}if(keep&&!keep(pts))continue;pts.forEach(([a,b],i)=>i?p.lineTo(a,-merc(b)):p.moveTo(a,-merc(b)));if(close)p.closePath()}return p};
 const nz=p=>p[0][0]>165&&p[0][0]<179.5&&p[0][1]<-33&&p[0][1]>-48,uk=p=>p.every(q=>q[0]>-11.5&&q[0]<2.6&&q[1]>49&&q[1]<61.5);
 return geo={w:mk(L.w,50,1,p=>!nz(p)&&!uk(p)),wnz:mk(L.w,50,1,nz),wuk:mk(L.w,50,1,uk),nz:mk(L.nz,1000,1),uk:mk(L.uk,500,1),lk:mk(L.lk,1000,1),rv:mk(L.rv,1000,0)}};
window.Chart=cv=>{
 const g=cv.getContext('2d'),G=unpack(),buf=document.createElement('canvas'),b=buf.getContext('2d');let W=10,H=10,D=1,key='';
 const size=(w,h,d)=>{W=w;H=h;D=d;for(const c of[cv,buf]){c.width=Math.round(w*d);c.height=Math.round(h*d)}key=''};
 const view=c=>{const wd=c[2]/(111.32*Math.cos(Math.min(60,Math.abs(c[1]))*Math.PI/180)),s=W/wd;return{s,x:W/2-c[0]*s,y:H/2+merc(c[1])*s}};
 const land=(g,v,km,lat,fine)=>{const near=km<6500&&lat<-30,nuk=km<4000&&lat>40,P=[G.w,near?G.nz:G.wnz,nuk?G.uk:G.wuk],px=1/v.s,set=()=>g.setTransform(D*v.s,0,0,D*v.s,D*v.x,D*v.y);
  g.setTransform(D,0,0,D,0,0);g.fillStyle=sea;g.fillRect(0,0,W,H);
  // meridians and parallels
  const st=km>12000?30:km>5000?10:km>1500?5:km>600?2:km>200?1:.5;g.strokeStyle=mixc(.13);g.lineWidth=.6;g.beginPath();const l0=-v.x/v.s,l1=(W-v.x)/v.s;for(let x=Math.ceil(l0/st)*st;x<l1;x+=st){const X=v.x+x*v.s;g.moveTo(X,0);g.lineTo(X,H)}for(let y=-80;y<=80;y+=st){const Y=v.y-merc(y)*v.s;if(Y>0&&Y<H){g.moveTo(0,Y);g.lineTo(W,Y)}}g.stroke();
  g.lineJoin='round';const k=Math.min(1,W/900+.25),off=(fine?[3.5,7.6,12.6,18.6,25.8,34.4,44.6]:[3.5,7.6]).map(d=>d*k*(km>9000?.72:1));set();
  for(let i=off.length-1;i>=0;i--){const d=off[i];g.strokeStyle=mixc(.47-.055*i);g.lineWidth=(2*d+1)*px;for(const p of P)g.stroke(p);g.strokeStyle=sea;g.lineWidth=(2*d-.9)*px;for(const p of P)g.stroke(p)}
  g.fillStyle=LAND;for(const p of P)g.fill(p);
  if(near&&km<1500){g.strokeStyle='#8a959c';g.lineWidth=.8*px;g.stroke(G.rv);g.fillStyle=sea;g.fill(G.lk);g.strokeStyle='#5d676e';g.lineWidth=.7*px;g.stroke(G.lk)}
  g.strokeStyle='#30363b';g.lineWidth=1.05*px;for(const p of P)g.stroke(p);g.setTransform(D,0,0,D,0,0)};
 // the ruled border with a degree scale
 const frame=(v,km)=>{const st=km>12000?10:km>5000?5:km>1500?1:km>600?.5:.25,a=5,w=4;g.fillStyle='#e6e5df';g.fillRect(0,0,W,a);g.fillRect(0,H-a,W,a);g.fillRect(0,0,a,H);g.fillRect(W-a,0,a,H);g.fillStyle='#f3f2ee';g.fillRect(a,a,W-2*a,w);g.fillRect(a,H-a-w,W-2*a,w);g.fillRect(a,a,w,H-2*a);g.fillRect(W-a-w,a,w,H-2*a);g.fillStyle='#3a4046';
  const l0=Math.floor((a-v.x)/v.s/st),l1=(W-v.x)/v.s/st;for(let i=l0;i<l1;i++)if(i&1){const x0=Math.max(a,v.x+i*st*v.s),x1=Math.min(W-a,v.x+(i+1)*st*v.s);if(x1>x0){g.fillRect(x0,a+1,x1-x0,w-1.5);g.fillRect(x0,H-a-w+.5,x1-x0,w-1.5)}}
  for(let i=Math.floor(-80/st);i<80/st;i++)if(i&1){const y0=Math.max(a+w,v.y-merc((i+1)*st)*v.s),y1=Math.min(H-a-w,v.y-merc(i*st)*v.s);if(y1>y0){g.fillRect(a+1,y0,w-1.5,y1-y0);g.fillRect(W-a-w+.5,y0,w-1.5,y1-y0)}}
  g.strokeStyle='#3a4046';g.lineWidth=.8;g.strokeRect(a,a,W-2*a,H-2*a);g.strokeRect(a+w,a+w,W-2*a-2*w,H-2*a-2*w)};
 const draw=(cam,over,moving)=>{const v=view(cam),pt=(x,y)=>[v.x+x*v.s,v.y-merc(y)*v.s];
  if(moving){key='';land(g,v,cam[2],cam[1],false)}else{const k=cam.map(x=>x.toFixed(3)).join();if(k!==key){land(b,v,cam[2],cam[1],true);key=k}g.setTransform(1,0,0,1,0,0);g.drawImage(buf,0,0);g.setTransform(D,0,0,D,0,0)}
  over&&over(g,pt,W,H);frame(v,cam[2])};
 return{size,draw,F,get w(){return W}}};
}
