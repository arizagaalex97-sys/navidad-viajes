// Código compartido: menú, sesión, nieve, tarjetas
const sesion = JSON.parse(localStorage.getItem('sesion') || 'null');

function pintarMenu(solido){
  const n = document.getElementById('nav');
  n.className = solido ? 'solido' : '';
  n.innerHTML = `<ul class="izq"><li><a href="index.html#destinos">Destinos</a></li><li><a href="buscar.html">Buscar</a></li><li><a href="index.html#incluye">Incluye</a></li></ul>
  <a class="logo" href="index.html">Navidad<b>en</b>Ruta<small>viajes</small></a>
  <ul class="der"><li><a href="index.html#reserva">Reservar</a></li>
  ${sesion ? `<li>Hola, ${sesion.nombre.split(' ')[0]}</li><li><a href="#" id="salir" class="nav-btn">Salir</a></li>`
           : `<li><a href="login.html" class="nav-btn">Ingresar</a></li>`}</ul>`;
  const s = document.getElementById('salir');
  if (s) s.onclick = e => { e.preventDefault(); localStorage.removeItem('sesion'); location.href = 'index.html'; };
  if (!solido) addEventListener('scroll', () => n.classList.toggle('fijo', scrollY > 60));
}

function tarjeta(d){
  return `<article class="card"><div class="img"><img src="${d.foto}" alt="${d.nombre}, ${d.pais}" loading="lazy" onerror="this.remove()"><span class="tag">${d.dias} días</span></div>
  <div class="info"><span class="pais">${d.pais}</span><h3>${d.nombre}</h3><p>${d.desc}</p>
  <div class="pie"><div><small>Desde</small><strong>$${d.precio.toLocaleString('en-US')}</strong></div><a href="index.html#reserva">Reservar</a></div></div></article>`;
}

function nevar(){
  const c = document.getElementById('nieve'); if (!c) return;
  const x = c.getContext('2d'); let W, H; const f = [];
  const medir = () => { W = c.width = innerWidth; H = c.height = innerHeight; };
  medir(); addEventListener('resize', medir);
  for (let i = 0; i < 60; i++) f.push({x:Math.random()*2400, y:Math.random()*1200, r:Math.random()*2.2+.8, v:Math.random()*.8+.4});
  (function dibujar(){
    x.clearRect(0,0,W,H); x.fillStyle = 'rgba(255,255,255,.7)';
    f.forEach(p => { x.beginPath(); x.arc(p.x % W, p.y, p.r, 0, 6.3); x.fill();
      p.y += p.v; p.x += Math.sin(p.y/45)*.35; if (p.y > H){ p.y = -5; p.x = Math.random()*W; } });
    requestAnimationFrame(dibujar);
  })();
}
nevar();
