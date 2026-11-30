'use strict';
const $ = id => document.getElementById(id);
const NS = 'http://www.w3.org/2000/svg';
const rad = a => a*Math.PI/180;
const point = (x,y,r,a) => [x+r*Math.cos(rad(a)), y+r*Math.sin(rad(a))];
function arc(x,y,r,f) {
  const start=point(x,y,r,135), end=point(x,y,r,135+270*f);
  return f > 0 ? `M ${start.join(' ')} A ${r} ${r} 0 ${f>2/3?1:0} 1 ${end.join(' ')}` : '';
}
function gauge(name,x,max,step) {
  $(name+'Track').setAttribute('d',arc(x,215,153,1));
  const ticks=$(name+'Ticks');
  for(let v=0;v<=max;v+=step){
    const a=135+270*v/max, major=v%(step*2)===0;
    const p=point(x,215,141,a), q=point(x,215,major?129:134,a);
    const line=document.createElementNS(NS,'line');
    for(const [k,val] of Object.entries({x1:p[0],y1:p[1],x2:q[0],y2:q[1],class:major?'major':'tick'}))line.setAttribute(k,val);
    ticks.appendChild(line);
    if(major){const t=document.createElementNS(NS,'text'), pos=point(x,215,114,a);t.setAttribute('x',pos[0]);t.setAttribute('y',pos[1]+4);t.setAttribute('text-anchor','middle');t.setAttribute('class','label');t.textContent=name==='rpm'?v/1000:v;ticks.appendChild(t);}
  }
}
gauge('speed',250,200,10);gauge('rpm',850,8000,500);
let sport=false,demo=false,frame=0,start=0;
function render(){
 const speed=Number($('speed').value),rpm=Number($('rpm').value);
 $('speedValue').textContent=speed;
 $('rpmValue').textContent=(rpm/1000).toFixed(1);
 $('speedArc').setAttribute('d',arc(250,215,153,speed/200));
 $('rpmArc').setAttribute('d',arc(850,215,153,rpm/8000));
 $('gear').textContent=speed===0?'P':Math.min(8,1+Math.floor(speed/24));
 $('mode').textContent=sport?'SPORT PLUS':'COMFORT';
}
function stop(){demo=false;cancelAnimationFrame(frame);$('demo').textContent='Start demo';}
function animate(now){if(!demo)return;const t=(now-start)/1000;const speed=Math.round(70+70*Math.sin(t*.55-Math.PI/2));$('speed').value=speed;$('rpm').value=Math.round((900+speed*26+450*Math.sin(t*2))/100)*100;render();frame=requestAnimationFrame(animate);}
$('demo').onclick=()=>{if(demo){stop();return;}demo=true;start=performance.now();$('demo').textContent='Stop demo';frame=requestAnimationFrame(animate);};
for(const id of ['speed','rpm'])$(id).oninput=()=>{stop();render();};
$('sport').onclick=()=>{sport=!sport;$('sport').textContent=sport?'Comfort mode':'Sport mode';render();};
render();
const fullscreen=$('fullscreen');
if(!document.documentElement.requestFullscreen)fullscreen.hidden=true;
fullscreen.onclick=async()=>{
  try {
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.querySelector('main').requestFullscreen();
  } catch { fullscreen.textContent='Fullscreen unavailable'; }
};
document.addEventListener('fullscreenchange',()=>fullscreen.textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen');
let installPrompt;
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();installPrompt=event;$('install').hidden=false;
});
$('install').onclick=async()=>{
  if(!installPrompt)return;
  await installPrompt.prompt();installPrompt=null;$('install').hidden=true;
};
window.addEventListener('appinstalled',()=>{$('install').hidden=true;});
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol)){
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
}
