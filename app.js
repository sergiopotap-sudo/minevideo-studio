// MineVideo Studio v1 — GitHub Pages / iPhone
(function(){
  const file=document.getElementById('file');
  const upload=document.getElementById('upload');
  if(file && upload){
    upload.addEventListener('click',()=>file.click());
    file.addEventListener('change',e=>{
      const f=e.target.files && e.target.files[0];
      if(!f)return;
      const url=URL.createObjectURL(f);
      upload.innerHTML='<img src="'+url+'" alt="Выбранное фото">';
    });
  }
  function route(){
    const hash=location.hash.replace('#','').split('?')[0]||'home';
    document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===hash));
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);
  route();
})();
