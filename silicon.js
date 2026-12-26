(()=>{
 const gate=$('#gate');
 gate.onclick=()=>{
   const high=$('.demo').classList.toggle('high');
   gate.setAttribute('aria-pressed',String(high));
   $('#inText').textContent=high?'IN 1':'IN 0';
   $('#outText').textContent=high?'OUT 0':'OUT 1';
   $('#pText').textContent=high?'PMOS OFF':'PMOS ON';
   $('#nText').textContent=high?'NMOS ON':'NMOS OFF';
   $('#logic').textContent=high?'1 → 0':'0 → 1';
 };
const flow=[
 ['RTL design','Describe a register and its enable logic in Verilog. The design captures the input on a rising clock edge when enable is high.'],
 ['Simulation','A testbench drives the clock, reset, enable and data inputs. Check that the output holds its value when enable is low.'],
 ['Logic synthesis','Map the RTL to gates and flip-flops from a standard-cell library. Check that the synthesized netlist is logically equivalent to the RTL.'],
 ['Test insertion','Connect scan-capable registers into chains so test patterns can reach internal logic. Check test coverage and equivalence.'],
 ['Floorplanning','Set the die boundary and core area. Place large memory blocks and reserve space for signal routing and I/O.'],
 ['Power planning','Connect the supply and ground rings to a grid of metal straps that will feed the standard cells.'],
 ['Cell placement','Arrange standard cells in legal rows around the fixed blocks. Refine their positions to reduce wire length, congestion and timing violations.'],
 ['Clock tree synthesis','Insert buffers and distribute the clock to registers. Balance arrival times across branches to control clock skew.'],
 ['Signal routing','Connect cell pins with tracks on different metal layers. Vias join those layers where the route changes direction.'],
 ['Signoff checks','Extract parasitics and check timing, power integrity, design rules and layout versus schematic. Violations can send the layout back for another iteration.'],
 ['GDSII stream-out','Export the verified layout geometry and layer mapping for manufacturing handoff. This diagram illustrates the process and does not represent a fabricated chip.']
];
const bg=$('#backplane'),big=$('#wide'),dialog=$('#detail'),slider=$('#scrub');
const cyan='#22d3ee',gold='#f59e0b',blue='#659aff',mint='#57ead0',violet='#ac96ff',gray='#8da8c6';
let ctx,w,h,ratio,clock=0,stage=-1,cursor=0,selected=0,raf=0,last=0,needs=true;
function line(points,color=cyan,width=2,opacity=1){
 ctx.save();ctx.globalAlpha*=opacity;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(points[0],points[1]);
 for(let i=2;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);ctx.stroke();ctx.restore()
}
function rect(x,y,a,b,color,opacity=1,outline=false){
 ctx.save();ctx.globalAlpha*=opacity;ctx.fillStyle=ctx.strokeStyle=color;
 if(outline)ctx.strokeRect(x,y,a,b);else ctx.fillRect(x,y,a,b);ctx.restore()
}
function label(str,x,y,color=gray,size=16){
 ctx.fillStyle=color;ctx.font=size+'px Jet, monospace';ctx.fillText(str,x,y)
}
function dot(x,y,c,r=4){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()}
function signal(x,y,end,t,c){
 const a=x+(end-x)*(t%1);
 rect(a-15,y-2,15,4,c,.45);dot(a,y,c,4)
}
const grid=document.createElement('canvas');grid.width=900;grid.height=440;
ctx=grid.getContext('2d');
for(let x=10;x<900;x+=20)for(let y=10;y<440;y+=20)rect(x,y,1.6,1.6,gray,.21);
function draw(n,t){
 const u=t%1;
 ctx.drawImage(grid,0,0);
 if(n===0){
 const code=['module register (','  input clk, rst, en,','  input [7:0] d,','  output reg [7:0] q',');','always @(posedge clk)','  if (rst) q <= 0;', '  else if (en) q <= d;', 'endmodule'];
 const row=Math.floor(u*code.length);
 rect(32,44+row*40,387,34,cyan,.15);
 code.forEach((s,i)=>{label(String(i+1),42,68+i*40,gray,16);label(s,78,68+i*40,i===row?gold:cyan,21)});
 rect(582,110,180,220,blue,.13);rect(582,110,180,220,cyan,.95,true);
 for(const [i,name] of ['D','EN','RST','CLK'].entries()){
  const y=142+50*i;line([455,y,582,y],cyan);signal(455,y,582,t*3+i*.32,gold);label(name,600,y+6,cyan,20)
 }
 label('Q',720,148,cyan,20);line([762,142,870,142],cyan);signal(762,142,870,t*3,gold);
 line([582,281,593,292,582,303],cyan);label('8-bit register',569,375,gray,21);
 return}
 if(n===1){
 const names=['clk','rst','en','d[0]','q[0]'],vals=['0101010101010101','1100000000000000','0011110000111100','0011001100110000','X001100000011000'];
 names.forEach((name,i)=>{let y=80+76*i;label(name,25,y-10,gray,20);const pts=[];
 for(let j=0;j<16;j++){const v=vals[i][j],x=130+j*46,yy=y-(v==='1'?36:v==='X'?18:0);pts.push(x,yy,x+46,yy)}
 line(pts,i===4?gold:cyan,3)});
 line([130+736*u,15,130+736*u,425],'#fff',2,.75);return}
 if(n<4){
 for(let r=0;r<4;r++){
 const y=65+r*102;
 for(let j=0;j<4;j++){
 const x=65+j*208,c=n===3&&j===3?gold:cyan;
 rect(x,y-28,115,56,c,.12);rect(x,y-28,115,56,c,1,true);
 label(['AND','MUX','XOR',n===3?'SCAN FF':'DFF'][j],x+15,y+7,c,18);
 line([x-37,y,x,y],c);line([x+115,y,x+171,y],c);
 signal(x-35,y,x,t*4+.2*r,c);
 if(j<3&&r<3)line([x+135,y,x+135,y+86,x+208,y+86],blue,1.4,.8)
 }
 if(n===3){line([786,y,842,y,842,y+48,720,y+48,720,y+28],gold,2.4);signal(720,y+48,842,1-u,gold)}
 }
 return}
 const layers=[cyan,blue,mint,violet,gold];
 rect(69,21,762,398,gray,.9,true);rect(92,44,716,352,cyan,.8,true);
 for(let i=0;i<31;i++){for(const y of [25,405])rect(84+i*24,y,13,9,gold,.8)}
 for(let i=0;i<14;i++){for(const x of [74,817])rect(x,55+i*24,9,14,gold,.8)}
 const macros=[[109,60,165,111],[109,265,165,113],[627,60,161,111],[627,265,161,113]];
 for(const [x,y,a,b] of macros){
 rect(x,y,a,b,blue,.18);rect(x,y,a,b,blue,1,true);
 for(let j=0;j<18;j++)rect(x+8+j*8,y+7,4,b-14,cyan,.27);
 if(n<6)label('SRAM',x+56,y+63,'#dcfaff',20)
 }
 if(n===4){label('CORE',410,224,cyan,29);rect(96+u*700,45,2,350,cyan,.7);return}
 if(n>=6){
 for(let j=0;j<22;j++){
  const y=57+j*15;
  for(let x=107;x<783;){
   const len=9+((j*19+x*13)%18);
   if((x>=281&&x+len<621)||(y>172&&y<248))rect(x,y,len,10,layers[(x+j)%4],.36+.25*Math.sin((x+2*j)*.12+t*6));
   x+=len+3
  }
 }}
 for(let i=0;i<2;i++){
  const c=i?blue:gold;
  rect(84+i*6,36+i*6,732-i*12,368-i*12,c,.85,true);
  for(let j=0;j<9;j++)rect(123+j*80+i*9,37,3,366,c,.52);
  for(let j=0;j<5;j++){const y=77+j*68+i*9;rect(85,y,730,3,c,.59);if(n===5)signal(85,y,815,t*1.7+j*.08,c)}
 }
 if(n>=7){
 function tree(x,y,dx,dy,depth){
  if(!depth)return;
  for(const side of [-1,1]){
   const xx=x+side*dx;line([x,y,xx,y],gold,3);
   for(const dir of [-1,1]){
    const yy=y+dir*dy;line([xx,y,xx,yy],gold,3);dot(xx,yy,'#ffda89',4);
    tree(xx,yy,dx/2,dy/2,depth-1)
   }
  }
 }
 tree(450,220,175,84,2);dot(450,220,gold,6+u*5)
 }
 if(n>=8){
 for(let i=0;i<84;i++){
  const x=106+(i*211)%633,y=56+(i*97)%311,end=110+(i*157)%668,yy=56+(i*123)%309;
  const col=layers[i%4];line([x,y,end,y,end,yy],col,1.8,.74);
  rect(end-2,y-2,4,4,'#fff',.85);
  if(i%9===0)signal(x,y,end,t*2+i*.13,col)
 }}
 if(n===9){rect(70+u*726,20,34,400,mint,.18);line([70+u*726,20,70+u*726,420],mint,3);rect(320,191,260,58,'#071524',.96);label('STA · DRC · LVS',347,227,mint,22)}
 if(n===10){rect(60,12,780,416,gold,.85,true);rect(342,179,216,82,'#081321',.96);rect(342,179,216,82,cyan,1,true);label('GDSII',390,234,cyan,40)}
}
flow.forEach(([name],i)=>{
 const li=document.createElement('li'),button=document.createElement('button');
 button.textContent=name;button.onclick=()=>open(i);li.append(button);
 $('#steps').append(li);$('#segments').append(document.createElement('i'))
});
function show(index){
 selected=index;slider.value=index;slider.setAttribute('aria-valuetext',flow[index][0]);
 $('#stageTitle').textContent=flow[index][0];$('#explain').textContent=flow[index][1];
 $('#prev').disabled=index===0;$('#next').disabled=index===flow.length-1;
 needs=true;request()
}
function open(index){dialog.showModal();show(index);slider.focus()}
slider.oninput=()=>show(+slider.value);
$('#prev').onclick=()=>show(Math.max(0,selected-1));
$('#next').onclick=()=>show(Math.min(flow.length-1,selected+1));
$('#dismiss').onclick=()=>dialog.close();
dialog.onclose=()=>{needs=true;request()};
$('#inspect').onclick=()=>open(stage);
function measure(){
 const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
 cursor=Math.min(10,Math.max(0,scrollY/max*10.6));
 const next=Math.min(10,Math.floor(cursor+(paused?0:.14)));
 if(next!==stage){
  stage=next;$('#stageName').textContent=flow[stage][0];
  for(const group of ['#steps','#segments'])Array.from($(group).children).forEach((el,i)=>el.className=i===stage?'now':i<stage?'past':'');
 }
 needs=true;request();
}
function resize(){
 w=innerWidth;h=innerHeight;ratio=Math.min(devicePixelRatio||1,1.5);
 bg.width=Math.round(w*ratio);bg.height=Math.round(h*ratio);measure()
}
function paint(){
 if(!dialog.open){
 ctx=bg.getContext('2d');
 ctx.setTransform(ratio,0,0,ratio,0,0);ctx.clearRect(0,0,w,h);
 const base=Math.floor(cursor),frac=cursor-base;
 const blend=paused||base===10?0:Math.max(0,(frac-.72)/.28);
 const size=w<650?Math.max(w/620,h/980):Math.max(w/870,h/680);
 const y=h*.5-220*size+(paused?0:Math.sin(clock*.65)*9-12*Math.sin(frac*Math.PI));
 ctx.translate((w-900*size)/2,y);ctx.scale(size,size);
 const alpha=stage===0?.23:w<750?.24:.37;
 ctx.globalAlpha=alpha*(1-blend);draw(base,clock/6);
 if(blend>0){ctx.globalAlpha=alpha*blend;draw(base+1,clock/6)}
 }
 if(dialog.open){
  ctx=big.getContext('2d');ctx.clearRect(0,0,900,440);ctx.globalAlpha=1;draw(selected,clock/6);
 }
}
function tick(now){
 raf=0;if(document.hidden)return;
 if(needs||(!paused&&now-last>=48)){
  if(!paused)clock+=Math.min(80,now-last)/1000;
  last=now;needs=false;paint()
 }
 if(!paused)request();
}
function request(){if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)}
addEventListener('resize',resize);addEventListener('scroll',measure,{passive:true});
document.addEventListener('visibilitychange',measure);
$('#motion').addEventListener('click',measure);reduced.addEventListener('change',measure);
document.fonts.ready.then(measure);resize()
})();
