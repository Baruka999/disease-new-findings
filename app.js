const buttons=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.card')];
const count=document.querySelector('#count');
function apply(filter){
  let shown=0;
  cards.forEach(card=>{
    const ok=filter==='all'||card.dataset.tags.split(' ').includes(filter);
    card.hidden=!ok;
    if(ok)shown++;
  });
  buttons.forEach(b=>{
    const active=b.dataset.filter===filter;
    b.classList.toggle('active',active);
    b.setAttribute('aria-pressed',String(active));
  });
  count.textContent=`${shown}件を表示しています`;
}
buttons.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.filter)));
apply('all');
