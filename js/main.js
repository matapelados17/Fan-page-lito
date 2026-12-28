// Animación: las secciones aparecen al bajar
document.documentElement.classList.add('js');
const observador = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
});
document.querySelectorAll('.revelar').forEach(s => observador.observe(s));

// Fotos: ocultar las que faltan y ampliar al tocar
const visor = document.querySelector('#visor');
document.querySelectorAll('.marco img').forEach(img => {
  const ocultar = () => img.hidden = true;
  img.addEventListener('error', ocultar);
  if (img.complete && !img.naturalWidth) ocultar();
  img.addEventListener('click', () => {
    const grande = visor.querySelector('img');
    grande.src = img.src;
    grande.alt = img.alt;
    visor.showModal();
  });
});

// Música: el navegador solo la permite después de un clic
const musica = document.querySelector('#musica');
const sonido = document.querySelector('#sonido');
musica.volume = 0.6;
const actualizar = () => {
  sonido.textContent = musica.paused ? 'Activar música' : 'Pausar música';
  sonido.setAttribute('aria-pressed', !musica.paused);
};
musica.addEventListener('play', actualizar);
musica.addEventListener('pause', actualizar);
sonido.addEventListener('click', () => musica.paused ? musica.play() : musica.pause());
document.querySelector('#entrar').addEventListener('click', () => {
  document.querySelector('#intro').classList.add('fuera');
  musica.play();
});

// Chispas doradas que suben
const lienzo = document.querySelector('#chispas');
const ctx = lienzo.getContext('2d');
const ajustar = () => { lienzo.width = innerWidth; lienzo.height = innerHeight; };
addEventListener('resize', ajustar);
ajustar();
const chispas = Array.from({ length: 70 }, () => ({
  x: Math.random(), y: Math.random(), r: Math.random() * 2.5 + .5, v: Math.random() * .0015 + .0004
}));
function dibujar() {
  ctx.clearRect(0, 0, lienzo.width, lienzo.height);
  ctx.fillStyle = '#ffc83d';
  ctx.shadowColor = '#ff9d00';
  ctx.shadowBlur = 10;
  chispas.forEach(c => {
    c.y -= c.v;
    if (c.y < 0) { c.y = 1; c.x = Math.random(); }
    ctx.beginPath();
    ctx.arc(c.x * lienzo.width, c.y * lienzo.height, c.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(dibujar);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) dibujar();
