const $=s=>document.querySelector(s),ticker=$('.ticker'),art=$('.art'),intro=$('.intro'),panel=$('.panorama'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
for(let i=0;i<5;i++)ticker.append(ticker.firstElementChild.cloneNode(true));
document.querySelectorAll('.fan img').forEach((el,i)=>{const d=i-2.5;el.style.setProperty('--d',d);el.style.setProperty('--q',d*d)});
function fit(){
 const box=$('h1'),r=document.createRange();r.selectNodeContents(box);
 art.style.fontSize=document.documentElement.clientWidth*.966*parseFloat(getComputedStyle(box).fontSize)/r.getBoundingClientRect().width+'px';
 box.style.fontSize=$('.inverse').style.fontSize='inherit';
}
const clamp=x=>Math.min(1,Math.max(0,x));
function paint(){
 const h=innerHeight,top=intro.getBoundingClientRect().top;
 $('aside').classList.toggle('on',top<0&&$('footer').getBoundingClientRect().top>h*.8);
 if(reduce.matches)return;
 if(top>-h&&top<h)intro.style.setProperty('--f',1-(1-clamp((h*.72-top)/h))**3);
 if(scrollY<h)art.style.setProperty('--y',scrollY*.14+'px');
 const y=panel.getBoundingClientRect().top;if(y<h&&y>-h)panel.style.setProperty('--offset',(clamp(y/h)-.5)*13+'%');
}
let frame;function update(){cancelAnimationFrame(frame);frame=requestAnimationFrame(paint)}
addEventListener('scroll',update,{passive:true});addEventListener('resize',()=>{fit();update()});
addEventListener('pointermove',e=>{if(!reduce.matches&&e.pointerType==='mouse'&&scrollY<innerHeight)art.style.setProperty('--x',((e.clientX/innerWidth-.5)*24)+'px')});
fit();paint();
