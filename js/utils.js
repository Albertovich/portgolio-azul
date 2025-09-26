export function getContainerSize(el){
  const r=el.getBoundingClientRect();
  return { w: Math.max(1, Math.floor(r.width)), h: Math.max(1, Math.floor(r.height)) };
}

export function setupThemeToggle(btn){
  const CLAVE='azul-tema';
  const saved=localStorage.getItem(CLAVE);
  if(saved==='claro') document.body.classList.add('claro');
  btn.addEventListener('click',()=>{
    document.body.classList.toggle('claro');
    localStorage.setItem(CLAVE, document.body.classList.contains('claro')?'claro':'oscuro');
  });
}

export function positionWheel(rueda, nodos){
  const N=nodos.length; if(!N) return;
  const rect=rueda.getBoundingClientRect();
  const menor=Math.min(rect.width, rect.height);
  const radio=Math.max(120, Math.min(360, menor*0.34));
  nodos.forEach((n,i)=>{
    const angDeg=(360/N)*i-90;
    n.style.setProperty('--ang', angDeg+'deg');
    n.style.setProperty('--radioRueda', radio+'px');
  });
}
