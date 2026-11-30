'use strict';
// Procedural Gotham scene: all animation is local, with no vehicle connection.
(()=>{
 const canvas=document.getElementById('gotham'), ctx=canvas.getContext('2d');
 if(!ctx)return;
 let w=0,h=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,frame=0,t=0,last=0;
 const rand=(n)=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
 const buildings=Array.from({length:44},(_,i)=>({x:i/43,width:.018+rand(i+100)*.04,height:.08+rand(i+200)*.32,spire:rand(i+300)>.7}));
 const bats=Array.from({length:12},(_,i)=>({offset:rand(i+400),y:.15+rand(i+500)*.47,size:9+rand(i+600)*19,speed:.025+rand(i+700)*.045}));
 const rain=Array.from({length:100},(_,i)=>({x:rand(i+800),y:rand(i+900),s:.18+rand(i+1000)*.42}));
 function resize(){const d=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw();}
 function bat(x,y,s,flap){
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#020307';ctx.strokeStyle='#63758b66';ctx.lineWidth=.045;
  ctx.beginPath();ctx.moveTo(0,-.1);ctx.lineTo(-.13,-.35);ctx.lineTo(-.22,-.12);ctx.quadraticCurveTo(-.55,-.32-flap*.25,-1.1,-.25-flap*.7);ctx.quadraticCurveTo(-.88,.06,-.7,.15);ctx.quadraticCurveTo(-.45,-.02,-.36,.27);ctx.lineTo(0,.42);ctx.lineTo(.36,.27);ctx.quadraticCurveTo(.45,-.02,.7,.15);ctx.quadraticCurveTo(.88,.06,1.1,-.25-flap*.7);ctx.quadraticCurveTo(.55,-.32-flap*.25,.22,-.12);ctx.lineTo(.13,-.35);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 }
 function draw(){
  if(!w||!h)return;
  const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#03070f');sky.addColorStop(.54,'#15243b');sky.addColorStop(1,'#020305');ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
  const mx=w*.5+Math.sin(t*.21)*w*.12,my=h*.24,r=Math.min(w,h)*.15;
  const glow=ctx.createRadialGradient(mx,my,r*.4,mx,my,r*2.8);glow.addColorStop(0,'#e5cc7952');glow.addColorStop(.4,'#a5a0a42a');glow.addColorStop(1,'#ffffff00');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  const beam=ctx.createLinearGradient(mx,my,w*.79,h*.89);beam.addColorStop(0,'#e6cf7938');beam.addColorStop(1,'#e6cf7902');ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(mx-r*.8,my);ctx.lineTo(mx+r*.8,my);ctx.lineTo(w*.79,h*.89);ctx.closePath();ctx.fill();
  ctx.fillStyle='#d8c991ad';ctx.beginPath();ctx.arc(mx,my,r*.64,0,Math.PI*2);ctx.fill();bat(mx,my,r*.48,.1);
  for(let i=0;i<buildings.length;i++){const b=buildings[i],x=b.x*w,bw=b.width*w,bh=b.height*h,y=h*.86-bh;ctx.fillStyle=i%2?'#09111d':'#060c16';ctx.fillRect(x,y,bw,bh+h*.16);if(b.spire){ctx.fillRect(x+bw*.4,y-bh*.18,bw*.2,bh*.18);ctx.fillRect(x+bw*.48,y-bh*.35,bw*.04,bh*.2);}
   for(let row=0;row<9;row++)for(let col=0;col<3;col++){if(rand(i*100+row*3+col)>.77){ctx.fillStyle=(Math.sin(t*.9+i+row)>-.7)?'#bd92564c':'#43506b35';ctx.fillRect(x+bw*(.15+col*.29),y+bh*(.12+row*.09),Math.max(1,bw*.09),Math.max(1,bh*.025));}}
  }
  for(let i=0;i<5;i++){const x=((t*(12+i*5)+i*w*.27)%(w*1.5))-w*.25;const g=ctx.createRadialGradient(x,h*(.46+i*.08),0,x,h*(.46+i*.08),w*.24);g.addColorStop(0,'#a6b7d315');g.addColorStop(1,'#a6b7d300');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);}
  for(let i=0;i<bats.length;i++){const b=bats[i],x=(((b.offset+t*b.speed)%1.2)-.1)*w,y=b.y*h+Math.sin(t*1.8+i)*h*.028;bat(x,y,b.size*Math.min(w/1000,1.5),Math.sin(t*8+i));}
  ctx.lineWidth=.7;ctx.strokeStyle='#91b5d331';ctx.beginPath();for(const p of rain){const x=((p.x-t*.05)%1+1)%1*w,y=((p.y+t*p.s)%1)*h;ctx.moveTo(x,y);ctx.lineTo(x-7,y+15);}ctx.stroke();
 }
 function animate(now){if(paused)return;t+=Math.min((now-last)/1000,.05);last=now;draw();frame=requestAnimationFrame(animate);}
 function run(){cancelAnimationFrame(frame);if(!paused){last=performance.now();frame=requestAnimationFrame(animate);}}
 const menu=document.getElementById('settings'), controls=document.getElementById('controls'),motion=document.getElementById('motion');
 function toggle(open){controls.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'CLOSE':'MENU';}
 menu.onclick=()=>toggle(!controls.classList.contains('open'));
 motion.textContent=paused?'Resume scenery':'Pause scenery';
 motion.onclick=()=>{paused=!paused;motion.textContent=paused?'Resume scenery':'Pause scenery';run();};
 document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);});
 window.addEventListener('resize',resize);resize();run();
})();
