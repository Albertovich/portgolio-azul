// Tests básicos (se muestran en la consola). No modifican el DOM ni bloquean la app.
(async function(){
  const ok=(cond,msg)=>{ if(!cond){ console.error('TEST FAIL:', msg); } else { console.log('%cTEST OK','color:green', msg); } };
  try{ await window.__appReadyPromise; }catch(e){ console.error('La app no inició:', e); return; }

  ok(!!window.p5, 'p5 está presente en window');
  ok(document.querySelectorAll('.nodo').length===6,'Se crean 6 nodos');
  ok(window.__instanciasCount===6,'Se crean 6 instancias p5');
  // Abrir modal con clic y cerrarlo pulsando el botón
  const first=document.querySelector('.nodo'); first && first.click();
  ok(document.getElementById('modal').classList.contains('activa'),'Modal abre');
  document.getElementById('cerrar').click();
  ok(!document.getElementById('modal').classList.contains('activa'),'Modal cierra');
  // Canvases en nodos
  setTimeout(()=>{
    const canvases=[...document.querySelectorAll('.nodo canvas')];
    ok(canvases.length===6,'Cada nodo contiene su canvas');
    ok(!!window.__heroP5, 'heroP5 instanciado');
    ok(!!document.querySelector('.figura canvas'),'Canvas del héroe presente');
  }, 200);

  // Nuevo test: verificar que el héroe ha encontrado targets (> 0)
  setTimeout(()=>{
    const count = window.__heroTargetsCount || 0;
    ok(count > 0, 'Targets del héroe > 0 (' + count + ')');
  }, 600);
})();
