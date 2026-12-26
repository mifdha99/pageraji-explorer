const q=new URLSearchParams(location.search),dest=q.get('alam');
if(dest==='logawa'||dest==='slamet'){
  document.body.dataset.screen='alam';
  import('./nature.js').then(m=>m.openNature(dest==='logawa')).catch(e=>{
   console.error(e);
   document.body.innerHTML='<section class="expError">Mode alam perlu WebGL 2. Muat ulang atau coba Chrome dengan akselerasi grafis.<br><a href="?sta=1200">Kembali ke desa</a></section>';
  });
}else{
  import('./explorer');
}
