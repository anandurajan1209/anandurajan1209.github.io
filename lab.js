const $=s=>document.querySelector(s);
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches;
try{if(!paused) paused=localStorage.getItem('portfolio-motion')==='off'}catch{}
function motion(){
 if(paused)root.classList.add('settled');
 root.classList.toggle('still',paused);
 root.classList.toggle('play-motion',!paused);
 const control=$('#motion'),action=paused?'Play':'Pause';
 const icon=paused?'<polygon points="4,2 18,10 4,18"/>':'<rect x="3" y="2" width="5" height="16"/><rect x="12" y="2" width="5" height="16"/>';
 control.innerHTML='<svg aria-hidden="true" viewBox="0 0 20 20">'+icon+'</svg><span>'+action+'</span>';
 control.title=action+' animations';
 control.setAttribute('aria-label',control.title);
}
motion();
$('#motion').onclick=()=>{
 paused=!paused;motion();
 try{localStorage.setItem('portfolio-motion',paused?'off':'on')}catch{}
 illuminate();
};
reduced.addEventListener('change',()=>{
 paused=reduced.matches;
 try{if(!paused)paused=localStorage.getItem('portfolio-motion')==='off'}catch{}
 motion();
});
function menu(open){
 $('#nav').classList.toggle('open',open);
 if(open) document.querySelector("#nav a").focus();
 $('#menu').setAttribute('aria-expanded',open);
 $('#menu').textContent=open?'Close':'Menu';
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('header').addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}});
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('#email').textContent);$('#status').textContent='Email copied.'}
 catch{let range=document.createRange();range.selectNodeContents($('#email'));let selection=getSelection();selection.removeAllRanges();selection.addRange(range);$('#status').textContent='Email selected. Use your device’s Copy command.'}
};
const chars=[...'Anandu Rajan'];
let clk='M70 63',bus='',ticks='';
chars.forEach((ch,i)=>{
 const x=80+36*i;
 clk+='H'+(x+8)+'V32h18v31';
 ticks+='<path d="M'+(x+8)+' 14V204" stroke="#93a4bd30" stroke-dasharray="3 4"/>';
 bus+='<polygon points="'+x+',165 '+(x+4)+',146 '+(x+32)+',146 '+(x+36)+',165 '+(x+32)+',184 '+(x+4)+',184" fill="#f59e0b13" stroke="#F59E0B"/><text x="'+(x+18)+'" y="172" text-anchor="middle" style="fill:#ffbd50;font-size:20px">'+(ch===' '?' ':ch)+'</text>';
});
$('#plot').innerHTML=ticks+'<text x="13" y="53">clk</text><text x="13" y="112">valid</text><text x="13" y="171">data</text><path stroke="#22D3EE" stroke-width="2.5" d="'+clk+'H525 M70 122H80V92H512V122H525"/>'+bus+'<path class="probe" style="--distance:432px" d="M80 10V208" stroke="#e6edf7" stroke-width="2"/>';

let frame=0;
function illuminate(){
 trackScroll();
 frame=0;

}
function update(){if(!frame)frame=requestAnimationFrame(illuminate)}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);reduced.addEventListener('change',update);
document.querySelectorAll('#plot polygon').forEach((el,i)=>el.style.animationDelay=i*.5-6+'s');
const chapters=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('nav a[href^="#"]')];
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  for(const entry of entries){
   if(entry.isIntersecting||entry.boundingClientRect.top<0) entry.target.classList.remove('waiting');
   else if(entry.boundingClientRect.top>innerHeight) entry.target.classList.add('waiting');
  }
 },{threshold:0});
 document.querySelectorAll('.sheet, section h2,.pinout,.asic,.timeline article,#contact .actions').forEach(el=>{
  el.classList.add('reveal');
  if(el.getBoundingClientRect().top>innerHeight) el.classList.add('waiting');
  reveal.observe(el);
 });
}
function trackScroll(){
 const range=document.documentElement.scrollHeight-innerHeight;
 const fraction=Math.max(0,Math.min(1,scrollY/Math.max(range,1)));
 $('.progress').style.transform='scaleX('+fraction+')';
 const current=fraction>.99?chapters.at(-1):chapters.filter(s=>s.getBoundingClientRect().top<innerHeight*.4).at(-1);
 links.forEach(a=>{
  const active=current&&a.hash==='#'+current.id;
  a.classList.toggle('active',!!active);
  if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 });
}
illuminate();