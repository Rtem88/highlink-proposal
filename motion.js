const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],ticker=$('.ticker'),art=$('.art'),intro=$('.intro'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
for(let i=0;i<5;i++)ticker.append(ticker.firstElementChild.cloneNode(true));
const tabs=all('.tabs button'),plans=all('.plan');
tabs.forEach((tab,i)=>tab.onclick=()=>tabs.forEach((el,j)=>{el.setAttribute('aria-pressed',i===j);plans[j].hidden=i!==j}));
const play=$('.strip button'),reel=$('.strip div');
play.onclick=()=>{const paused=reel.style.animationPlayState==='paused';reel.style.animationPlayState=paused?'running':'paused';play.firstChild.src='img/'+(paused?'pause':'play')+'.svg';play.setAttribute('aria-label',paused?'Зупинити фотострічку':'Запустити фотострічку')};
function fit(){
 let box=$('h1'),r=document.createRange();r.selectNodeContents(box);
 const width=document.documentElement.clientWidth*.974;
 const px=width*parseFloat(getComputedStyle(box).fontSize)/r.getBoundingClientRect().width;
 box.style.fontSize=$('.inverse').style.fontSize=px+'px';
}
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>1-(1-clamp(x))**3,fan=all('.fan img'),cards=all('article'),tiles=all('.tiles div'),panels=all('.panorama'),duo=all('.duo img');
function paint(){
 const h=innerHeight,top=intro.getBoundingClientRect().top,small=innerWidth<=800;
 $('aside').classList.toggle('on',top<0&&$('#price').getBoundingClientRect().top>h*.55);
 if(reduce.matches)return;
 if(top>-2*h&&top<h){
 const exit=clamp((-top/h-(small?.19:.54))/.52);
 $('.pin').style.transform='scale('+(1-exit*.24)+')';
 $('.pin').style.opacity=1-exit;
 fan.forEach((img,i)=>{let d=i-3,f=ease((.86-top/h-i*.055)*1.75);
 img.style.transform='translate('+d*(f-1)*67+'%,'+(d*d*4.6*f-(1-f)*(65+Math.abs(d)*9))+'%) rotate('+(d*6*f+(1-f)*32)+'deg)';img.style.opacity=clamp((f-.52)*2.4)});
 }
 if(scrollY<2*h)art.style.setProperty('--y',Math.min(scrollY,h)*.15+'px');
 for(const panel of panels){let y=panel.getBoundingClientRect().top;panel.style.setProperty('--offset',(clamp(y/h)-.5)*14+'%')}
 const cy=$('.cards').getBoundingClientRect().top;
 cards.forEach((card,i)=>{const mid=small?i%2:i%3===1;let y=cy+card.offsetTop;
 const f=ease((h-y)/(.56*h));let dy=mid?(small?5:10)+clamp(y/h)*3:0;card.style.transform='translateY(calc('+dy+'vw + '+(1-f)*120+'px)) scale('+(0.89+.11*f)+')';card.style.opacity=clamp((f-.52)*2.4)});
 const ty=$('.tiles').getBoundingClientRect().top;
 tiles.forEach((tile,i)=>{const f=ease((h-ty-tile.offsetTop)/(.52*h));tile.style.transform='translateY('+(1-f)*160+'px) scale('+(.7+.3*f)+')';tile.style.opacity=clamp((f-.52)*2.4)});
 const t=clamp($('.duo').getBoundingClientRect().top/h);duo[0].style.transform='translateY('+(-6*t)+'vw)';duo[1].style.transform='translateY('+12*t+'vw)';
 $('.stage').style.setProperty('--ty',clamp(($('#price').getBoundingClientRect().top/h+.18))*12+'%')
}
let frame;function update(){cancelAnimationFrame(frame);frame=requestAnimationFrame(paint)}
addEventListener('scroll',update,{passive:true});addEventListener('resize',()=>{fit();update()});
addEventListener('pointermove',e=>{if(!reduce.matches&&e.pointerType==='mouse'&&scrollY<innerHeight)art.style.setProperty('--x',((e.clientX/innerWidth-.5)*22)+'px')});
fit();paint();document.fonts.ready.then(()=>{fit();paint()});
new IntersectionObserver(([entry])=>entry.target.classList.toggle('offscreen',!entry.isIntersecting)).observe(document.querySelector('.hero'));
