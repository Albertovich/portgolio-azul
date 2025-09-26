import { getContainerSize } from './utils.js';

export function initHero(container){
  const el = (typeof container==='string') ? document.querySelector(container) : container;
  const heroSketch = (p)=>{
    let stars=[], meteors=[]; let target={x:0,y:0}; let hasMouse=false; let fadeAlpha=30;
    const NAME='ALBERTO'; let pg, targets=[], particles=[];

    function makeStars(){
      const {w,h}=getContainerSize(p._container);
      const n=Math.max(120, Math.floor(w*h*0.00028));
      stars=[]; for(let i=0;i<n;i++){ stars.push({x:p.random(w), y:p.random(h), r:p.random(0.6,1.8), tw:p.random(0.08,0.5)}); }
    }
    function buildNameTargets(){
      const {w,h}=getContainerSize(p._container);
      if(pg) pg.remove(); pg=p.createGraphics(w,h); pg.pixelDensity(1);
      pg.background(0); pg.fill(255); pg.noStroke();
      pg.textAlign(pg.CENTER, pg.CENTER);
      let fs=Math.min(w,h)*0.22; pg.textSize(fs);
      let tw=pg.textWidth(NAME); if(tw>w*0.82){ fs*=(w*0.82)/tw; pg.textSize(fs); }
      pg.text(NAME, w/2, h/2); pg.loadPixels();
      targets=[]; const step=Math.max(5, Math.floor(Math.min(w,h)*0.01));
      const W = pg.width, H = pg.height;
      for(let y=0;y<H;y+=step){
        for(let x=0;x<W;x+=step){
          const idx = 4*(x + y*W) + 3; // usar width del buffer
          if(pg.pixels[idx] > 100){ targets.push({x, y}); }
        }
      }
      const want=Math.min(1500, targets.length);
      if(particles.length>want) particles.length=want;
      while(particles.length<want) particles.push({x:p.random(w),y:p.random(h),vx:0,vy:0,ti:particles.length});
      for(let i=0;i<particles.length;i++){ particles[i].ti=Math.floor(i/particles.length*targets.length); }
      try{ window.__heroTargetsCount = targets.length; }catch: pass
    }
    function spawnMeteor(){
      const {w,h}=getContainerSize(p._container);
      const side=Math.floor(p.random(4));
      let x,y; if(side===0){x=-20;y=p.random(h);} else if(side===1){x=w+20;y=p.random(h);} else if(side===2){x=p.random(w);y=-20;} else {x=p.random(w);y=h+20;}
      meteors.push({x,y,vx:0,vy:0,life:p.random(50,110),trail:[]});
    }
    function steer(m){
      const dx=target.x-m.x, dy=target.y-m.y; const d=Math.max(0.001, Math.hypot(dx,dy));
      const ux=dx/d, uy=dy/d; m.vx=m.vx*0.92+ux*0.5; m.vy=m.vy*0.92+uy*0.5;
      const sp=Math.hypot(m.vx,m.vy), max=6; if(sp>max){ m.vx=m.vx/sp*max; m.vy=m.vy/sp*max; }
    }
    p.setup=()=>{ const {w,h}=getContainerSize(p._container); p.createCanvas(w,h); p.background(0); makeStars(); buildNameTargets(); };
    p.windowResized=()=>{ const {w,h}=getContainerSize(p._container); p.resizeCanvas(w,h); makeStars(); buildNameTargets(); };
    p.mouseMoved=()=>{ hasMouse=true; target.x=p.mouseX; target.y=p.mouseY; };
    p.mouseOut=()=>{ hasMouse=false; };
    p.draw=()=>{
      p.noStroke(); p.fill(0,fadeAlpha); p.rect(0,0,p.width,p.height);
      stars.forEach(s=>{ const a=200+Math.sin(p.frameCount*s.tw)*40; p.fill(255,255,255,a); p.circle(s.x,s.y,s.r); });
      if(!hasMouse){ target.x=p.width/2+Math.cos(p.frameCount*0.01)*p.width*0.25; target.y=p.height/2+Math.sin(p.frameCount*0.013)*p.height*0.25; }
      p.fill(255); p.noStroke();
      for(let i=0;i<particles.length;i++){
        const pt=particles[i], t=targets[pt.ti]; if(!t) continue;
        const ox=Math.sin((i*13.7+p.frameCount)*0.03)*1.2; const oy=Math.cos((i*9.1+p.frameCount)*0.03)*1.2;
        const dx=(t.x+ox)-pt.x, dy=(t.y+oy)-pt.y; pt.vx=pt.vx*0.85+dx*0.06; pt.vy=pt.vy*0.85+dy*0.06; pt.x+=pt.vx; pt.y+=pt.vy;
        p.circle(pt.x,pt.y,1.8);
      }
      if(p.frameCount%12===0) spawnMeteor();
      for(let i=meteors.length-1;i>=0;i--){ const m=meteors[i]; steer(m); m.x+=m.vx; m.y+=m.vy; m.life-=1; m.trail.push({x:m.x,y:m.y}); if(m.trail.length>24) m.trail.shift();
        for(let t=0;t<m.trail.length-1;t++){ const a=t/(m.trail.length-1); p.stroke(255,255*a); p.strokeWeight(2*(1-a)); const p0=m.trail[t], p1=m.trail[t+1]; p.line(p0.x,p0.y,p1.x,p1.y); }
        p.noStroke(); p.fill(255); p.circle(m.x,m.y,3);
        if(m.life<=0||m.x<-60||m.x>p.width+60||m.y<-60||m.y>p.height+60) meteors.splice(i,1);
      }
    };
  };
  const heroP5=new p5((p)=>{ p._container=el; heroSketch(p); }, el);
  return heroP5;
}
