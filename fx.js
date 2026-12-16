(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---- moving background: network nodes, data packets, floating code tokens ---- */
const c=document.getElementById('bg'),x=c.getContext('2d'),m={x:-999,y:-999},T=['0x1F','MQTT','TLS','</>','{ }','01','ESP32','SSH','AES','10110','SYN','ACK','::1','0xFF'];
let W,H,D,N=[],G=[],P=[];
const R=(a,b)=>a+Math.random()*(b-a);
function size(){D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);
 N=Array.from({length:Math.min(Math.round(W*H/20000),75)},()=>({x:R(0,W),y:R(0,H),vx:R(-.3,.3),vy:R(-.3,.3)}));
 G=Array.from({length:W<700?10:22},()=>({x:R(0,W),y:R(0,H),vx:R(-.15,.15),vy:-R(.15,.5),t:T[Math.random()*T.length|0],s:R(10,17),a:R(.12,.3),hex:Math.random()<.3,r:R(0,6),vr:R(-.006,.006),k:Math.random()<.5}))}
function hex(px,py,s,r){x.beginPath();for(let i=0;i<6;i++){const a=r+i*Math.PI/3;x[i?'lineTo':'moveTo'](px+s*Math.cos(a),py+s*Math.sin(a))}x.closePath();x.stroke()}
function draw(go){
 x.clearRect(0,0,W,H);
 for(const n of N){if(go){n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1}}
 const L=[];
 for(let i=0;i<N.length;i++){const a=N[i];
  for(let j=i+1;j<N.length;j++){const b=N[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<150){x.strokeStyle=`rgba(79,240,255,${.22*(1-d/150)})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();if(d<110)L.push([a,b])}}
  const dm=Math.hypot(a.x-m.x,a.y-m.y);if(dm<190){x.strokeStyle=`rgba(154,122,255,${.55*(1-dm/190)})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(m.x,m.y);x.stroke()}
  x.fillStyle='rgba(120,240,255,.75)';x.beginPath();x.arc(a.x,a.y,1.8,0,7);x.fill()}
 if(go&&L.length&&P.length<9&&Math.random()<.06)P.push({l:L[Math.random()*L.length|0],t:0,v:R(.012,.025)});
 P=P.filter(p=>p.t<1);
 for(const p of P){p.t+=p.v;const[a,b]=p.l,px=a.x+(b.x-a.x)*p.t,py=a.y+(b.y-a.y)*p.t;x.shadowColor='#3dffa8';x.shadowBlur=14;x.fillStyle='#3dffa8';x.beginPath();x.arc(px,py,2.6,0,7);x.fill();x.shadowBlur=0}
 for(const g of G){if(go){g.x+=g.vx;g.y+=g.vy;g.r+=g.vr;if(g.y<-30){g.y=H+30;g.x=R(0,W)}if(g.x<-60)g.x=W+40;if(g.x>W+60)g.x=-40}
  const col=g.k?'79,240,255':'154,122,255';x.strokeStyle=x.fillStyle=`rgba(${col},${g.a})`;x.lineWidth=1.2;
  if(g.hex)hex(g.x,g.y,g.s*1.3,g.r);else{x.font=`500 ${g.s}px JetBrains Mono,monospace`;x.fillText(g.t,g.x,g.y)}}
}
let on=true;window.__fx=v=>{on=v;c.style.display=v?'':'none';document.body.classList.toggle('nofx',!v);if(v&&!rm)loop()};function loop(){if(!on)return;draw(true);requestAnimationFrame(loop)}
size();addEventListener('resize',size);
rm?draw(false):loop();
/* ---- pointer: glow, card spotlight, hero parallax ---- */
const glow=document.querySelector('.glow'),art=document.querySelector('.hero-art');
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY;if(glow){glow.style.setProperty('--mx',e.clientX+'px');glow.style.setProperty('--my',e.clientY+'px')}
 const el=e.target.closest&&e.target.closest('.career,.future-grid article,.projects article,.evidence-grid a,.security-points,.stats article,.project-highlight,.reflection,.evidence-needed,.references,.table-scroll');
 if(el){const r=el.getBoundingClientRect();el.style.setProperty('--x',e.clientX-r.left+'px');el.style.setProperty('--y',e.clientY-r.top+'px')}
 if(art&&!rm&&innerWidth>680){const r=art.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/r.width,dy=(e.clientY-r.top-r.height/2)/r.height;
  art.style.setProperty('--ry',dx*14+'deg');art.style.setProperty('--rx',-dy*10+'deg');art.style.setProperty('--px',dx*10+'px');art.style.setProperty('--py',dy*8+'px')}});
addEventListener('pointerleave',()=>{m.x=m.y=-999});
/* ---- typing line in hero ---- */
const ty=document.getElementById('typed');
if(ty&&!rm){const S=[(window.MY_NAME?"Hi, I'm "+window.MY_NAME+", an IT student.":"Hi, I'm an Information Technology student."),"I build IoT projects with ESP32.","I'm learning to secure what I build.","Aspiring IoT Security Engineer."];let s=0,i=0,del=false;
 (function tick(){const w=S[s];ty.textContent=w.slice(0,i);let d=del?28:55;
  if(!del&&i===w.length){del=true;d=1800}else if(del&&i===0){del=false;s=(s+1)%S.length;d=350}else i+=del?-1:1;setTimeout(tick,d)})()}
/* ---- scroll reveal ---- */
if('IntersectionObserver'in window&&!rm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.08});
 document.querySelectorAll('.heading,.two-col>*,.career,.future-grid article,.projects article,.timeline article,.roadmap article,.evidence-grid a,.table-scroll,.project-highlight,.reflection,.note,.contact-inner>*').forEach((el,k)=>{el.classList.add('rv');el.style.transitionDelay=(k%4)*70+'ms';io.observe(el)})}
const dk=document.createElement('div');dk.className='dock';dk.innerHTML='<button id="fxb" aria-pressed="true">Effects: on</button><button id="drb" aria-pressed="true">Draft notes: on</button>';document.body.appendChild(dk);
[['fxb',v=>window.__fx(v),'Effects: '],['drb',v=>document.body.classList.toggle('hidedraft',!v),'Draft notes: ']].forEach(([id,f,l])=>{const b=document.getElementById(id);b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);b.textContent=l+(v?'on':'off');f(v)}});
/* ---- hero centerpiece when no portrait is present ---- */
const hz=document.querySelector('.hero-art');
if(hz&&!hz.querySelector('.portrait')){hz.insertAdjacentHTML('beforeend',`<div class="core" aria-hidden="true"><i class="sweep"></i><svg viewBox="0 0 200 200"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4ff0ff"/><stop offset="1" stop-color="#9a7aff"/></linearGradient></defs><circle class="pr" cx="100" cy="100" r="94"/><g class="tr" stroke="#4ff0ff" fill="none"><path d="M40 68H10M40 100H4M40 132H12M160 68H190M160 100H196M160 132H188M72 170L60 194M128 170L140 194"/></g><g fill="#4ff0ff"><circle cx="10" cy="68" r="3"/><circle cx="4" cy="100" r="3"/><circle cx="12" cy="132" r="3"/><circle cx="190" cy="68" r="3"/><circle cx="196" cy="100" r="3"/><circle cx="188" cy="132" r="3"/><circle cx="60" cy="194" r="3"/><circle cx="140" cy="194" r="3"/></g><g class="sh"><path d="M100 22L160 44V100C160 138 134 164 100 178C66 164 40 138 40 100V44Z" fill="#0a1226" fill-opacity=".85" stroke="url(#cg)" stroke-width="3"/><path d="M88 94V84a12 12 0 0 1 24 0V94" fill="none" stroke="url(#cg)" stroke-width="6" stroke-linecap="round"/><rect x="78" y="92" width="44" height="36" rx="7" fill="url(#cg)"/><circle cx="100" cy="106" r="4.5" fill="#06101f"/><rect x="98" y="108" width="4" height="11" rx="2" fill="#06101f"/></g></svg></div><span class="chip2 p1"><i></i>Encrypted</span><span class="chip2 p2"><i></i>Authenticated</span><span class="chip2 p3"><i></i>Monitored</span>`)}
})();
