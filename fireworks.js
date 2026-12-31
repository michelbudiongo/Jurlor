(() => {
  const canvas = document.getElementById("fireworks");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let width = 0, height = 0, particles = [], rockets = [];
  const startedAt = performance.now();
  const colors = ["#f5d28c", "#e8b45f", "#fff0c7", "#e98a8a", "#f7e7d0"];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px"; canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function launch() {
    const x = width * (0.14 + Math.random() * 0.72);
    rockets.push({x, y:height+8, targetY:height*(0.12+Math.random()*0.42), vx:(Math.random()-.5)*1.2, vy:-(6+Math.random()*2), color:colors[Math.floor(Math.random()*colors.length)]});
  }
  function burst(x,y,color) {
    const count=65+Math.floor(Math.random()*35), offset=Math.random()*Math.PI*2;
    for(let i=0;i<count;i++) { const a=offset+Math.PI*2*i/count, s=1.2+Math.random()*4.1;
      particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:55+Math.random()*35,maxLife:90,radius:1+Math.random()*1.8,color}); }
  }
  function frame(now) {
    ctx.clearRect(0,0,width,height);
    for(let i=rockets.length-1;i>=0;i--) { const r=rockets[i]; r.x+=r.vx; r.y+=r.vy; r.vy+=.035;
      ctx.beginPath();ctx.arc(r.x,r.y,2,0,Math.PI*2);ctx.fillStyle="#ffe6b5";ctx.shadowBlur=12;ctx.shadowColor=r.color;ctx.fill();ctx.shadowBlur=0;
      if(r.y<=r.targetY||r.vy>=0){burst(r.x,r.y,r.color);rockets.splice(i,1);} }
    for(let i=particles.length-1;i>=0;i--) { const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.045;p.vx*=.992;p.life--;
      if(p.life<=0){particles.splice(i,1);continue;}ctx.globalAlpha=Math.max(0,p.life/p.maxLife);ctx.beginPath();ctx.arc(p.x,p.y,p.radius,0,Math.PI*2);ctx.fillStyle=p.color;ctx.shadowBlur=9;ctx.shadowColor=p.color;ctx.fill(); }
    ctx.globalAlpha=1;ctx.shadowBlur=0;
    const elapsed=now-startedAt;
    if(elapsed<9000&&Math.random()<.075)launch();
    else if(elapsed>=9000&&elapsed<15000&&Math.random()<.018)launch();
    if(elapsed>15000&&particles.length===0&&rockets.length===0){canvas.classList.add("fireworks-finished");return;}
    requestAnimationFrame(frame);
  }
  resize();window.addEventListener("resize",resize);
  launch();setTimeout(launch,350);setTimeout(launch,800);
  requestAnimationFrame(frame);
})();
