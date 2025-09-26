// Carga robusta de p5 desde varios CDNs
export function loadScript(src){
  return new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src=src; s.defer=true; s.crossOrigin='anonymous';
    s.onload=()=>resolve(src); s.onerror=()=>reject(new Error('No se pudo cargar '+src));
    document.head.appendChild(s);
  });
}

export async function ensureP5(){
  if(window.p5 && window.p5.prototype && window.p5.prototype.createCanvas) return 'ok';
  const sources=[
    'https://cdn.jsdelivr.net/npm/p5@1.9.3/lib/p5.min.js',
    'https://unpkg.com/p5@1.9.3/lib/p5.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.3/p5.min.js'
  ];
  let lastErr=null;
  for(const url of sources){ try{ await loadScript(url); break; } catch(e){ lastErr=e; } }
  if(!(window.p5 && window.p5.prototype)) throw lastErr || new Error('p5 no disponible');
  return 'ok';
}
