// Carrusel de portada: una diapositiva por destino (usa DESTINOS de data.js)
(function () {
  const cont = document.getElementById('portada');
  if (!cont) return;

  const n = DESTINOS.length;
  cont.innerHTML =
    DESTINOS.map((d, i) => `
    <div class="slide${i === 0 ? ' activa' : ''}" style="background-image:url('${d.foto}')"
         role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${n}">
      <span class="nuevo">Destino de temporada</span>
      <h2>${d.nombre}</h2>
      <p class="meta">${d.pais} · ${d.dias} días · desde $${d.precio.toLocaleString('en-US')}</p>
      <a class="btn-oro" href="#destinos">Descubrir</a>
    </div>`).join('') +
    `<button class="flecha izq" aria-label="Destino anterior">&#10094;</button>
     <button class="flecha der" aria-label="Destino siguiente">&#10095;</button>
     <div class="puntos">${DESTINOS.map((d, i) =>
       `<button aria-label="Ir a ${d.nombre}"${i === 0 ? ' class="on"' : ''}></button>`).join('')}</div>`;

  const slides = cont.querySelectorAll('.slide');
  const puntos = cont.querySelectorAll('.puntos button');
  let actual = 0, timer;

  function ir(i) {
    actual = (i + n) % n;
    slides.forEach((s, k) => s.classList.toggle('activa', k === actual));
    puntos.forEach((p, k) => p.classList.toggle('on', k === actual));
  }
  function auto() { clearInterval(timer); timer = setInterval(() => ir(actual + 1), 5500); }

  cont.querySelector('.flecha.izq').onclick = () => { ir(actual - 1); auto(); };
  cont.querySelector('.flecha.der').onclick = () => { ir(actual + 1); auto(); };
  puntos.forEach((p, k) => p.onclick = () => { ir(k); auto(); });
  cont.addEventListener('mouseenter', () => clearInterval(timer));
  cont.addEventListener('mouseleave', auto);
  addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { ir(actual - 1); auto(); }
    if (e.key === 'ArrowRight') { ir(actual + 1); auto(); }
  });
  auto();
})();
