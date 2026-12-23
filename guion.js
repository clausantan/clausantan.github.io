// Marca en la barra superior el marco visible de esta sección
// y hace que el selector ES | EN abra el mismo marco en el otro idioma.
{
  const marcos = [...document.querySelectorAll('.marco')], puntos = [...document.querySelectorAll('.puntos a')];
  const nav = document.querySelector('nav'), activa = document.querySelector('nav .activa');
  const otro = document.getElementById('otro');
  // Las direcciones con número de marco (#m10) llevan a la sección que lo contiene.
  const pedido = document.getElementById(location.hash.slice(1));
  const enOtra = !pedido && puntos.find(a => a.hash === location.hash);
  if (enOtra) location.replace(enOtra.href);
  // La versión elegida con ES | EN se recuerda en este navegador para la próxima visita.
  otro.addEventListener('click', () => { try { localStorage.setItem('idioma', otro.lang); } catch {} });
  nav.scrollLeft = activa.offsetLeft - nav.offsetLeft - 16;
  let actual;
  const marcar = () => {
    let m = marcos[0];
    marcos.forEach(x => { if (x.getBoundingClientRect().top < innerHeight * 0.35) m = x; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) m = marcos.at(-1);
    if (m === actual) return;
    actual = m;
    puntos.forEach(a => a.classList.toggle('aqui', a.hash === '#' + m.id));
    otro.href = otro.href.split('#')[0] + (m === marcos[0] ? '' : '#' + m.id);
  };
  addEventListener('scroll', marcar, { passive: true });
  addEventListener('resize', marcar);
  marcar();
  // Al cargar la letra cambia el alto de los marcos: se vuelve al marco pedido en la dirección.
  if (pedido) document.fonts.ready.then(() => pedido.scrollIntoView({ behavior: 'instant' }));
}
