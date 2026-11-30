// Login de demostración con localStorage (en un sitio real se necesita un servidor)
pintarMenu(true);
let modoRegistro = false;
const $ = id => document.getElementById(id);

function modo(reg){
  modoRegistro = reg;
  $('tIn').classList.toggle('on', !reg); $('tReg').classList.toggle('on', reg);
  $('campoNombre').hidden = !reg; $('nombre').required = reg;
  $('enviar').textContent = reg ? 'Crear cuenta' : 'Ingresar'; $('msg').textContent = '';
}
$('tIn').onclick = () => modo(false);
$('tReg').onclick = () => modo(true);

$('form').onsubmit = e => {
  e.preventDefault();
  const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
  const correo = $('correo').value.trim().toLowerCase(), clave = $('clave').value;
  const msg = $('msg'); msg.className = 'msg';
  if (modoRegistro){
    if (usuarios.some(u => u.correo === correo)){ msg.textContent = 'Ese correo ya está registrado.'; msg.classList.add('err'); return; }
    usuarios.push({nombre: $('nombre').value.trim(), correo, clave});
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
    msg.textContent = 'Cuenta creada. Ahora puedes ingresar.'; modo(false);
  } else {
    const u = usuarios.find(u => u.correo === correo && u.clave === clave);
    if (!u){ msg.textContent = 'Correo o contraseña incorrectos.'; msg.classList.add('err'); return; }
    localStorage.setItem('sesion', JSON.stringify({nombre: u.nombre, correo: u.correo}));
    location.href = 'buscar.html';
  }
};
