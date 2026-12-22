// Marca en la barra superior el marco visible
// y hace que el selector ES | EN abra el mismo marco en el otro idioma.
{
  const marcos = [...document.querySelectorAll('.marco')], items = [...document.querySelectorAll('nav li')];
  const nav = document.querySelector('nav');
  const otro = document.getElementById('otro');
  // La versión elegida con ES | EN se recuerda en este navegador para la próxima visita.
  otro.addEventListener('click', () => { try { localStorage.setItem('idioma', otro.lang); } catch {} });
  let actual = 0;
  const marcar = () => {
    let n = 1;
    marcos.forEach((m, i) => { if (m.getBoundingClientRect().top < innerHeight * 0.35) n = i + 1; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) n = marcos.length;
    if (n === actual) return;
    actual = n;
    const s = marcos[n - 1].dataset.s;
    items.forEach(li => li.classList.toggle('activa', li.dataset.s === s));
    document.querySelectorAll('.puntos a').forEach(a => a.classList.toggle('aqui', +a.dataset.m === n));
    const li = items[s];
    nav.scrollLeft = li.offsetLeft - nav.offsetLeft - 16;
    otro.href = otro.href.split('#')[0] + (n > 1 ? '#m' + n : '');
  };
  addEventListener('scroll', marcar, { passive: true });
  addEventListener('resize', marcar);
  marcar();
  // Al cargar la letra cambia el alto de los marcos: se vuelve al marco pedido en la dirección.
  const pedido = document.getElementById(location.hash.slice(1));
  if (pedido) document.fonts.ready.then(() => pedido.scrollIntoView({ behavior: 'instant' }));
}
