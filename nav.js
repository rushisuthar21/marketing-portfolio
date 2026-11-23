(()=>{
const hdr=document.querySelector('.hdr'),ov=document.getElementById('ovl');if(!hdr||!ov)return;
const btn=hdr.querySelector('.mbtn'),root=document.documentElement;
let timer=0;
const isOpen=()=>ov.classList.contains('open');
const setOpen=o=>{
  clearTimeout(timer);
  if(o){
    const r=btn.getBoundingClientRect();
    ov.style.setProperty('--ox',(r.left+r.width/2)+'px');ov.style.setProperty('--oy',(r.top+r.height/2)+'px');
    ov.hidden=false;void ov.offsetWidth;ov.classList.add('open');
    ov.querySelector('.og a').focus({preventScroll:true});
  }else{
    ov.classList.remove('open');
    timer=setTimeout(()=>{ov.hidden=true},750);
  }
  btn.setAttribute('aria-expanded',o?'true':'false');
  hdr.classList.toggle('is-open',o);root.classList.toggle('menu-open',o);
};
btn.addEventListener('click',()=>setOpen(!isOpen()));
ov.addEventListener('click',e=>{if(e.target.closest('a')||e.target===ov||e.target.classList.contains('ovl-in'))setOpen(false)});
document.addEventListener('keydown',e=>{
  if(!isOpen())return;
  if(e.key==='Escape'){setOpen(false);btn.focus()}
  else if(e.key==='Tab'){
    const f=[btn,...ov.querySelectorAll('a')];const a=f.indexOf(document.activeElement);
    e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus();
  }
});
// Compact header once the page is scrolled
const onS=()=>hdr.classList.toggle('scrolled',scrollY>30);
addEventListener('scroll',onS,{passive:true});onS();
// Highlight the pill link for the section in view
const spy=[...hdr.querySelectorAll('.pill a[data-s]')].map(a=>[a,document.getElementById(a.dataset.s)]).filter(([,t])=>t);
if(spy.length){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    spy.forEach(([a,t])=>t===e.target?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  }),{rootMargin:'-40% 0px -55% 0px'});
  spy.forEach(([,t])=>io.observe(t));
}
})();
