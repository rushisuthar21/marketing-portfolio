(()=>{
const lb=document.getElementById('lb');if(!lb)return;
const img=lb.querySelector('img'),cap=lb.querySelector('figcaption');
let list=[],i=0,opener=null;
const show=()=>{const o=list[i];img.src=o.dataset.lb;img.alt=o.dataset.alt;cap.textContent=o.dataset.alt;lb.classList.toggle('single',list.length<2)};
const open=b=>{list=[...document.querySelectorAll('.events .ph')];i=list.indexOf(b);opener=b;show();lb.hidden=false;lb.classList.add('open');document.documentElement.classList.add('lb-open');lb.querySelector('.lb-x').focus()};
const close=()=>{lb.hidden=true;lb.classList.remove('open');document.documentElement.classList.remove('lb-open');opener?.focus()};
const step=d=>{i=(i+d+list.length)%list.length;show()};
document.addEventListener('click',e=>{
  const b=e.target.closest('.events .ph');
  if(b){open(b);return}
  if(lb.hidden)return;
  if(e.target.closest('.lb-x')||e.target===lb)close();
  else if(e.target.closest('.lb-p'))step(-1);
  else if(e.target.closest('.lb-n'))step(1);
});
document.addEventListener('keydown',e=>{
  if(lb.hidden)return;
  if(e.key==='Escape')close();
  else if(e.key==='ArrowLeft')step(-1);
  else if(e.key==='ArrowRight')step(1);
  else if(e.key==='Tab'){const f=[...lb.querySelectorAll('button')].filter(b=>b.offsetParent);if(!f.length)return;const a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}
});
let tx=0;
lb.addEventListener('touchstart',e=>{tx=e.changedTouches[0].clientX},{passive:true});
lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)step(dx<0?1:-1)},{passive:true});
})();
