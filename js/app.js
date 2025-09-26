import { ensureP5 } from './loader.js';
import { getContainerSize, setupThemeToggle, positionWheel } from './utils.js';
import { initHero } from './hero.js';
import { sketches, nombres } from './sketches.js';

// Hacemos accesible un promise para que los tests sepan cuándo iniciar
window.__appReadyPromise = (async function init(){
  await ensureP5();

  // Tema
  setupThemeToggle(document.getElementById('toggleTema'));

  // Hero
  const hero = initHero(document.querySelector('.figura'));
  window.__heroP5 = hero; // para tests

  // Rueda + nodos
  const rueda=document.getElementById('rueda');
  const nodos=[]; const instancias=[];
  for(let i=0;i<6;i++){
    const nodo=document.createElement('div');
    nodo.className='nodo'; nodo.setAttribute('role','img'); nodo.setAttribute('aria-label', nombres[i]);
    rueda.appendChild(nodo); nodos.push(nodo);
    const inst=new p5((p)=>{ p._container=nodo; sketches[i](p); }, nodo);
    instancias.push(inst);
    nodo.addEventListener('click',()=>abrirModal(i));
  }
  window.__instanciasCount = instancias.length; // para tests

  const obs=new ResizeObserver(()=>positionWheel(rueda, nodos));
  obs.observe(rueda); window.addEventListener('resize',()=>positionWheel(rueda, nodos));
  positionWheel(rueda, nodos);

  // Modal
  const modal=document.getElementById('modal');
  const contModal=document.getElementById('contenedorModal');
  const btnCerrar=document.getElementById('cerrar');
  let modalP5=null;
  function abrirModal(index){
    modal.classList.add('activa'); document.body.style.overflow='hidden';
    if(modalP5&&modalP5.remove){ modalP5.remove(); modalP5=null; }
    contModal.innerHTML=''; const cont=document.createElement('div'); cont.style.width='100%'; cont.style.height='100%'; contModal.appendChild(cont);
    modalP5=new p5((p)=>{ p._container=cont; sketches[index](p); }, cont);
  }
  function cerrarModal(){ if(modalP5&&modalP5.remove){ modalP5.remove(); modalP5=null; } modal.classList.remove('activa'); document.body.style.overflow='auto'; }
  btnCerrar.addEventListener('click', cerrarModal);
  modal.addEventListener('click',(e)=>{ if(e.target===modal) cerrarModal(); });
  window.addEventListener('keydown',(e)=>{ if(e.key==='Escape') cerrarModal(); });

  // Exponer helpers mínimos para tests (sin contaminar demasiado)
  window.__closeModal = cerrarModal;
  window.__modalEl = modal;

  return true;
})();
