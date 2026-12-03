const toast=document.getElementById('toast');
function showToast(t){toast.textContent=t;toast.style.opacity=1;clearTimeout(toast._h);toast._h=setTimeout(()=>toast.style.opacity=0,1800);}
document.querySelectorAll('.mod').forEach(m=>{
  m.addEventListener('click',()=>{
    if(m.classList.contains('open')){
      document.getElementById('map').style.display='block';
      showToast('电学 · 发现之路');
      if(window.anime)anime({targets:'#chain .node',translateY:[14,0],opacity:[0,1],delay:anime.stagger(70),duration:520,easing:'easeOutQuad'});
      document.getElementById('map').scrollIntoView({behavior:'smooth',block:'start'});
    }else{
      showToast('「'+m.querySelector('.name').textContent+'」板块建设中，先去玩「电」吧');
    }
  });
});
try{
  const p=JSON.parse(localStorage.getItem('gewu-progress')||'{}');
  if(p.dian01)document.getElementById('done1').style.display='block';
  if(p.dian04)document.getElementById('done4').style.display='block';
}catch(e){}
