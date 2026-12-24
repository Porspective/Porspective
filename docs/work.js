const $ = s => document.querySelector(s);
const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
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
