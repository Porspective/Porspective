const $ = s => document.querySelector(s);
const base = 'https://porspective.github.io/', git='https://github.com/Porspective/';
const projects = [
 ['ARGUS','Satellite imagery','I wanted to see if I could predict where my college town would grow. I gave ARGUS older maps and let it pick just 10% of the eligible land.','Across 24 places I held out of training, those picks captured 32.4% of later mapped growth on average. Following recent development captured 26.1%. In Las Vegas, the simple rule won.',[['Replay Norman',base+'argus/#map=35.241055,-97.479505&at=norman&growth=512&mode=test'],['Read the test',git+'argus/blob/main/OUTLOOK.md']]],
 ['Project Archive','Scientific computing','How do you read a scroll you can’t open? Researchers use CT scans to look for ink. I’m working on making that search faster on a Mac.','I built Osprey so two ink detectors could reuse the same GPU memory. Across 65 areas from six papyri, peak process memory fell by 57–58% compared with running the detectors directly in inkrs on my M5. Every eligible score matched. I’m still looking for ten previously unread letters together.',[['Run the Mac test',git+'osprey-ink'],['Fast 140 code',git+'reader3-metal']]],
 ['Read the Field','Football film','On third and one, my model gave Kansas City a 96% chance of running the ball. They ran it. Eight seconds later, same spot, 95%. Mahomes threw it.','I built a game so you can make the call before the snap. You can also play defense, draw routes and follow a player through real film. My model got 105 of 135 calls right in that game. A simple shotgun rule tied it. Across 34,273 snaps in 2025, my model got 524 more calls right than that rule.',[['Make the call',base+'read-the-field/'],['Track a player',base+'read-the-field/film.html?tracker=1'],['Play defense',base+'read-the-field/defense.html'],['Draw a route',base+'read-the-field/routes.html']]],
 ['AI operations','Crimson Web','What happens when two Macs try to do the same job? I used Claude Code to build a runner that checks who claimed a job. Then I found a problem. A job can finish right before the runner crashes, and the next Mac might try it again.','The link shows the original workflow with business data removed. In a separate simulation, I made the second Mac wait until someone could check whether the job had already run.',[['Inspect the workflow',git+'ai-ops-fleet'],['Try the inbox','https://crimson-web.com/#lab']]],
 ['ECHO','Acoustics','Can my laptop tell how far it is from a wall by listening to itself? I’m testing that with a speaker, a microphone and a measuring tape.','In two fresh runs, a stricter rule rejected all 20 groups tested with the wrong sound pattern. Next I need to move the laptop a known distance and see whether the reflection moves with it. I haven’t verified a wall measurement yet.',[]],
 ['Mowday','Small business software','When I ran a lawn service in Oklahoma, one rainy Thursday could change the rest of the week. I’m building Mowday to keep track of bookings, move jobs and catch mistakes in the books.','Try a rain delay or find the duplicate $140 payment. Both demos use fictional customer and payment data.',[['Try a booking',base+'mowday/'],['Replay a rain delay',base+'mowday/replay.html'],['Check the books',base+'mowday/close.html']]],
 ['Some Disassembly Required','Interactive 3D','I wanted to know what went inside a device before I took it apart. So I built a workbench where I can try putting it back together first.','Open a teardown, follow the order of the parts and switch to the 3D view. The workbench also lets you look up a different product.',[['Open the workbench',base+'unbuild/']]]
];
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const diagram=(id)=>{
 const stroke='#ff6838', white='#f1f2e8';
 const text=(x,y,t,c=white,sz=16)=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+sz+'">'+t+'</text>';
 const path=(d,c=white,w=1)=>'<path fill="none" d="'+d+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 const chart=(t,a,b,c,d,scale)=>text(24,34,t,'#adb9b7',13)+text(24,81,a)+text(394,81,b,stroke,19)+path('M24 106h'+parseFloat(b)*scale,stroke,14)+text(24,161,c)+text(394,161,d)+path('M24 186h'+parseFloat(d)*scale,white,14);
 const demos=[
 chart('GROWTH CAPTURED  /  24 AREAS','ARGUS','32.4%','Recent growth','26.1%',11),
 chart('PEAK MEMORY  /  BASELINE = 100%','Osprey, first comparison','41.9%','Direct run','100%',4.3),
 text(24,35,'KC vs NE   /   RUN PROBABILITY','#adb9b7',14)+times(2,i=>text(24+i*230,90,i?'4th & 1':'3rd & 1')+text(24+i*230,150,i?'95%':'96%',white,53)+text(24+i*230,202,i?'Pass · incomplete':'Run · no gain',stroke)),
 text(24,35,'JOB CLAIM  /  EXAMPLE','#adb9b7',14)+text(24,102,'Mac A')+text(24,176,'Mac B')+path('M98 96H216V136H380M98 170H216V136',white,2)+text(125,83,'Claim',stroke)+text(125,196,'Skip')+'<circle cx="216" cy="136" r="8" fill="#ff6838"/>'+text(392,142,'Run'),
 text(24,35,'ECHO  /  SIGNAL SKETCH','#adb9b7',14)+path('M22 132H456','#738584')+path(times(441,i=>(i?'L':'M')+(i+20)+' '+(132+Math.sin(i*.69)*(72*Math.exp(-(((i-95)/26)**2))+34*Math.exp(-(((i-317)/33)**2))))),stroke,2)+text(82,218,'Sound')+text(292,218,'Reflection'),
 text(24,35,'MOWDAY  /  SAMPLE WEEK','#adb9b7',14)+times(5,i=>text(25+i*91,83,['MON','TUE','WED','THU','FRI'][i]) +times(3,j=>'<rect x="'+(25+i*91)+'" y="'+(98+j*33)+'" width="70" height="25" rx="3" fill="'+(i===3?'#ff6838':i===4&&j>0?'#738583':'#d1dacf')+'"/>'))+text(306,222,'Rain',stroke),
 text(24,35,'WORKBENCH  /  EXPLODED VIEW','#adb9b7',13)+times(6,i=>'<path d="M108 '+(148-i*19)+'l126 -35 139 36 -126 40Z" fill="#192522" stroke="'+(i===5?stroke:white)+'" stroke-width="2"/>')
 ];
 return '<svg aria-hidden="true" viewBox="0 0 480 240" font-family="Mono">'+demos[id]+'</svg>';
};
$('#projects').innerHTML=projects.map(([name,kind,intro,proof,links],i)=>'<details '+(i===0?'open':'')+'><summary><span class="num">0'+(i+1)+'</span><strong>'+name+'</strong><span class="kind">'+kind+'</span><i aria-hidden="true"></i></summary><div class="detail"><div><p>'+intro+'</p><p>'+proof+'</p><div class="actions">'+links.map(([label,url])=>'<a class="textlink" href="'+url+'">'+label+' ↗</a>').join('')+'</div></div><div class="demo">'+diagram(i)+'</div></div></details>').join('');
$('#lines').innerHTML=times(51,i=>{
 const r=64+14*i;
 let points=times(241,j=>{
 const a=j/240*2*Math.PI,r2=r*(1+.098*Math.cos(3*a+r/240)+.046*Math.sin(7*a+r/130)+.06*Math.cos(2*a));
 return (j?'L':'M')+(1135+r2*Math.cos(a)*1.15+66*Math.cos(a*2)).toFixed(1)+' '+(449+r2*Math.sin(a)*.98+43*Math.sin(a*3)).toFixed(1)});
 return '<path d="'+points+'Z" fill="none" stroke="#78847e" stroke-width="'+(i%5===0?'1.2':'.72')+'" opacity="'+(i%5===0?'.31':'.22')+'"/>';
});
const viewer=$('#viewer'),range=$('#range');
$('#compare').onclick=()=>{$('#compare').setAttribute('aria-expanded','true');viewer.showModal();range.focus()};
viewer.onclose=()=>{$('#compare').setAttribute('aria-expanded','false');$('#compare').focus({preventScroll:true})};
$('#close').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer){let r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}});
range.oninput=()=>{$('.photo').style.setProperty('--cut',range.value+'%');range.setAttribute('aria-valuetext',range.value+'% before')};
const sat=$('#sat');
const move=(x,y)=>{sat.style.setProperty('--dx',x+'px');sat.style.setProperty('--dy',y+'px')};
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 $('.cover').onpointermove=e=>move((e.clientX/innerWidth-.5)*14,(e.clientY/innerHeight-.5)*11);
 $('.cover').onpointerleave=()=>move(0,0);
}
