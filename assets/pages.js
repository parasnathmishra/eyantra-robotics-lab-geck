(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
q('#burger').onclick=()=>q('nav').classList.toggle('open');
q('.more>button').onclick=e=>{e.stopPropagation();q('.more').classList.toggle('open')};
document.addEventListener('click',()=>q('.more').classList.remove('open'));
q('#theme').onclick=()=>{const d=document.body.classList.toggle('dark');try{localStorage.setItem('ey-theme',d?'dark':'light')}catch(e){}};
try{if(localStorage.getItem('ey-theme')==='dark')document.body.classList.add('dark')}catch(e){}
addEventListener('scroll',()=>{const h=document.documentElement.scrollHeight-innerHeight;q('#bar').style.width=(h?scrollY/h*100:0)+'%';q('#up').classList.toggle('show',scrollY>500)},{passive:true});
q('#up').onclick=()=>scrollTo(0,0);
if('IntersectionObserver'in window){
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05});
all('h2,.box,.card').forEach(el=>{el.classList.add('rv');io.observe(el)});
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const end=+e.target.dataset.n;let c=0;const t=setInterval(()=>{e.target.textContent=Math.min(++c,end);if(c>=end)clearInterval(t)},100)}));
all('[data-n]').forEach(x=>co.observe(x));
}else all('[data-n]').forEach(x=>x.textContent=x.dataset.n);
/* category filter chips */
all('.chip').forEach(b=>b.onclick=()=>{
all('.chip').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
let shown=0;all('[data-cat]').forEach(c=>{const ok=b.dataset.f==='all'||c.dataset.cat===b.dataset.f;c.hidden=!ok;if(ok){shown++;c.classList.add('in')}});
const em=q('.empty');if(em)em.style.display=shown?'none':'block'});
/* search */
const s=q('#search');
s.onkeydown=e=>{const v=s.value.trim().toLowerCase();if(e.key!=='Enter'||!v)return;
all('.hit').forEach(x=>x.classList.remove('hit'));
const hit=all('main .card,main .box,main h2,details').find(x=>!x.hidden&&x.textContent.toLowerCase().includes(v));
if(hit){if(hit.tagName==='DETAILS')hit.open=true;hit.classList.add('in','hit');hit.scrollIntoView({block:'center'});setTimeout(()=>hit.classList.remove('hit'),2500)}else{s.value='';s.placeholder='No match found'}};
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();s.focus()}if(e.key==='Escape')q('.more').classList.remove('open')});
})();
