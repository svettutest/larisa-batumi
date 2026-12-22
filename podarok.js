(()=>{const S=window.SAYT,T=S.tury,P=S.podarok||{},nb=s=>s.replace(/(^| )(в|и|с|о|к|у|на|по|до) /gi,'$1$2 '),ms=$('.ms');
const end=P.do?Date.parse(P.do):0,left=()=>end-Date.now();
let on=!P.do||left()>0;
$('#st').innerHTML=S.stroka.map(x=>`<span>${nb(x)}</span>`).join('');$('#pst').textContent=nb(S.podstroka);$('#lt').textContent=S.zagolovok;
document.title=S.stroka.join(' ')+' · Лариса, гид по Батуми и Аджарии';
const ce=x=>x.cena?`${x.cena} <small>с человека</small>`:'Спросить цену';
$('.ms .tk').innerHTML=S.pervye.map(i=>`<a href="#zapis" data-i="${i}"><img src="c/${T[i].foto}.webp" alt="" loading="lazy"><b>${nb(T[i].n)}</b><i>${T[i].cena?T[i].cena+' с человека':'Спросить цену'}</i></a>`).join('');
const gf=`<div class="gf" data-gift><h3>Книга о&nbsp;вашем дне в&nbsp;подарок к&nbsp;туру</h3><div class="pr">${P.cena?`<s>${P.cena}</s>`:''}<b>$0</b></div>${P.do?'<div class="tm" data-tm></div>':''}<a class="btn" style="color:var(--ink)" href="#zapis">Забронировать бесплатно</a><span class="sm">Бронь бесплатная, тур оплачивается отдельно</span></div>`;
const tgm=x=>'https://t.me/Larisa_Tkach?text='+encodeURIComponent(`Лариса, здравствуйте! Хочу бесплатно забронировать место на маршрут «${x.n}»${on?' и книгу о моём дне в подарок':''}. ${x.cena?'Какой день у вас свободен?':'Сколько стоит тур и какой день свободен?'}`);
$('#tg').innerHTML=gf+T.map((x,i)=>`<a class="tr1" target="_blank" rel="noopener" href="${tgm(x)}" style="--c:${x.cvet}"><span class="cv"><img src="c/${x.foto}.webp" alt="" loading="lazy"><b>${nb(x.n)}</b></span><span class="nm2">${nb(x.n)}</span><span class="ce">${ce(x)}</span>${x.dlit?`<span class="dl">${x.dlit}</span>`:''}<p>${nb(x.txt)}</p><span class="btn">Забронировать бесплатно</span></a>`).join('');
$('#ro').innerHTML=[0,1].map(k=>S.kadry.map(f=>`<img src="c/${f}.webp" alt="" loading="lazy"${k?' aria-hidden="true"':''}>`).join('')).join('');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();$$('#ro img').forEach(i=>i.loading='eager')}},{rootMargin:'900px'}).observe($('.zh'));
/* запись: маршруты вместо глав */
$('#gl').innerHTML=T.map((x,i)=>`<button aria-pressed="${!i}" data-i="${i}">${nb(x.n)}${x.cena?', '+x.cena:''}</button>`).join('');
const one=b=>{$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b));letter()};
const W={'я один':'Еду один','я одна':'Еду одна','нас двое':'Нас двое','мы с детьми':'Едем с детьми','компания друзей':'Едем компанией друзей'};
let last='';
function letter(){const pk=k=>$(`.chips[data-k="${k}"] [aria-pressed=true]`),x=T[+pk('g').dataset.i];
 const t=`Лариса, здравствуйте! Хочу бесплатно забронировать место на маршрут «${x.n}»${on?' и книгу о моём дне в подарок':''}. ${W[pk('n').textContent]}. Когда: ${pk('w').textContent}. ${x.cena?'Какой день у вас свободен?':'Сколько стоит тур и какой день свободен?'}`;
 const o=last.split(' ');last=t;$('#msg').innerHTML=t.split(' ').map((w,i)=>`<span${o[i]===w?'':` class="w" style="animation-delay:${Math.min(i*.012,.4)}s"`}>${w}</span>`).join(' ');$('#tg0').href='https://t.me/Larisa_Tkach?text='+encodeURIComponent(t)}
$$('.chips button').forEach(b=>{if(!b.hasAttribute('aria-pressed'))b.setAttribute('aria-pressed',false);b.onclick=()=>one(b)});
$$('[data-i][href="#zapis"]').forEach(a=>a.addEventListener('click',()=>{const b=$(`#gl [data-i="${a.dataset.i}"]`);if(b)one(b)}));
$('#cp').onclick=async e=>{try{await navigator.clipboard.writeText(last)}catch{const a=document.createElement('textarea');a.value=last;document.body.append(a);a.select();document.execCommand('copy');a.remove()}e.target.textContent='Скопировано';setTimeout(()=>e.target.textContent='Скопировать',1800)};
/* подарок и таймер: срок один для всех, после него подарок исчезает */
const z=n=>String(n).padStart(2,'0'),pl=(n,a,b,c)=>n%10===1&&n%100!==11?a:n%10>1&&n%10<5&&(n%100<12||n%100>14)?b:c;
function gift(){on=!P.do||left()>0;$$('[data-gift]').forEach(e=>e.hidden=!on);$$('#tg .tr1').forEach((a,i)=>a.href=tgm(T[i]));
 if(P.do&&on){const s=Math.floor(left()/1000),d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60),c=s%60;
  $$('[data-tl]').forEach(e=>e.textContent=`ещё ${d?d+' '+pl(d,'день','дня','дней')+' ':''}${z(h)}:${z(m)}:${z(c)}`);
  $$('[data-tm]').forEach(e=>e.innerHTML=[[d,pl(d,'день','дня','дней')],[z(h),pl(h,'час','часа','часов')],[z(m),'мин'],[z(c),'сек']].map(x=>`<span><b>${x[0]}</b>${x[1]}</span>`).join(''))}}
$('#gi').innerHTML=`<span>Книга о вашем дне в подарок</span>${P.cena?`<s>${P.cena}</s>`:''}<b>$0</b>${P.do?'<span data-tl></span>':''}`;
gift();letter();if(P.do){let was=on;setInterval(()=>{gift();if(was!==on){was=on;letter()}},1000)}
const io2=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(e.isIntersecting){$('.cv',e.target).style.animationDelay=(k++)*90+'ms';e.target.classList.add('in');io2.unobserve(e.target)}})},{threshold:.12});$$('.tr1').forEach(x=>io2.observe(x));
/* влёт через настоящий мост в Батуми */
const A=$('.a img',ms),B=$('.b',ms),V=$('video',B),h=$('h1',ms),ld=$('.ld',ms),s1=$('.s1',ms),s2=$('.s2',ms),p2=$('.p2',ms),p3=$('.p3',ms),tk=$$('.tk a',ms),ss=(a,b,v)=>{const x=cl((v-a)/(b-a));return x*x*(3-2*x)};
let s=0,X=0,Y=0,tx=0,ty=0,first=1,src='';
function aim(){const m=mob(),w=A.naturalWidth||1,hh=A.naturalHeight||1,W0=ms.clientWidth,H0=$('.a',ms).clientHeight,k=Math.max(W0/w,H0/hh),px=m?.49:.69,py=m?.655:.62;
 ms.style.setProperty('--ax',((W0-w*k)/2+w*k*px)+'px');ms.style.setProperty('--ay',((H0-hh*k)*(m?.6:.7)+hh*k*py)+'px');const v=m?'media/vid-m.mp4':'media/vid-d.mp4';if(src!==v){src=v;V.src=v}}
A.complete?aim():A.onload=aim;addEventListener('resize',aim);
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5}});
function f(now){requestAnimationFrame(f);const b=ms.getBoundingClientRect();if(b.bottom<0)return;const g=cl(-b.top/innerHeight,0,3.4);s=first?g:s+(g-s)*.14;first=0;X+=(tx-X)*.08;Y+=(ty-Y)*.08;
 const o=ss(.08,.75,s),z=Math.pow(ss(.1,1.6,s),1.5),r=Math.pow(ss(.55,1.65,s),1.7),c=ss(2,2.7,s);
 A.style.transform=`translate3d(${X*-22}px,${Y*-12}px,0) scale(${1.035+Math.sin(now/3800)*.008+z*4.2})`;
 B.style.visibility=r>.002?'visible':'hidden';ms.style.setProperty('--r',r>=1?'400vmax':r*175+'vmax');
 if(r>.002&&V.paused)V.play().catch(()=>{});if(r<=.002&&!V.paused)V.pause();
 V.style.transform=`translate3d(${X*-14}px,${Y*-8}px,0) scale(${1.22-.17*ss(.6,2,s)})`;
 h.style.transform=`translate3d(${X*-10}px,${-o*210}px,0) scale(${1-o*.08})`;h.style.opacity=1-o;
 ld.style.opacity=1-o;ld.style.translate=`0 ${o*90}px`;ld.style.visibility=o>=1?'hidden':'';
 const a=ss(1.5,1.95,s);s1.style.opacity=1-.75*ss(.6,1.3,s);s2.style.opacity=a;p2.style.opacity=a;p2.style.transform=`translateY(${(1-a)*58}px)`;
 p3.style.visibility=c>0?'visible':'hidden';tk.forEach((k,i)=>{const u=ss(2+i*.1,2.6+i*.1,s);k.style.translate=`${(1-u)*(120+i*10)}vw 0`;k.style.rotate=(1-u)*14+'deg'})}
requestAnimationFrame(f)})();
