// Portada: los versículos se turnan solos cada 9 segundos.
// Se detienen mientras el cursor o el foco del teclado están sobre el versículo,
// para que se pueda leer con calma.
(() => {
  const versos = document.getElementById('versos');
  if (!versos) return;
  const figs = [...versos.querySelectorAll('figure')];
  const ms = 9000;
  let i = 0, timer = 0;
  const mostrar = n => {
    i = (n + figs.length) % figs.length;
    figs.forEach((f, k) => { f.classList.toggle('ver', k === i); f.setAttribute('aria-hidden', k !== i); });
  };
  const seguir = () => { clearInterval(timer); timer = setInterval(() => mostrar(i + 1), ms); };
  const parar = () => clearInterval(timer);
  versos.addEventListener('pointerenter', parar);
  versos.addEventListener('pointerleave', seguir);
  versos.addEventListener('focusin', parar);
  versos.addEventListener('focusout', seguir);
  mostrar(0);
  seguir();
})();
