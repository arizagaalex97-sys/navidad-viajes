pintarMenu(true);
const $ = id => document.getElementById(id);
$('pais').innerHTML += [...new Set(DESTINOS.map(d => d.pais))].map(p => `<option>${p}</option>`).join('');

function filtrar(){
  const q = $('q').value.toLowerCase(), pais = $('pais').value, max = +$('max').value;
  $('maxv').textContent = '$' + max.toLocaleString('en-US');
  let r = DESTINOS.filter(d => (d.nombre + ' ' + d.pais + ' ' + d.desc).toLowerCase().includes(q) && (!pais || d.pais === pais) && d.precio <= max);
  if ($('orden').value === 'p') r.sort((a, b) => a.precio - b.precio);
  if ($('orden').value === 'd') r.sort((a, b) => b.dias - a.dias);
  $('res').textContent = r.length + (r.length === 1 ? ' viaje encontrado' : ' viajes encontrados');
  $('grid').innerHTML = r.length ? r.map(tarjeta).join('') : '<p class="vacio">No hay viajes con esos filtros. Prueba subir el presupuesto.</p>';
}
['q', 'pais', 'max', 'orden'].forEach(id => $(id).addEventListener('input', filtrar));
filtrar();
