// Portada: versículos que se turnan y botón para pausar el movimiento.
(() => {
  const hero = document.querySelector('.hero');
  const versos = document.getElementById('versos');
  if (!hero || !versos) return;
  const figs = [...versos.querySelectorAll('figure')];
  const puntos = document.getElementById('puntos');
  const pausa = document.getElementById('pausa');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const ms = 9000;
  let i = 0, timer = 0, pausado = false;

  puntos.innerHTML = figs.map((f, n) => `<button type="button" aria-label="${puntos.dataset.label} ${n + 1}: ${f.querySelector('cite').textContent}"></button>`).join('');
  const btns = [...puntos.children];
  const mostrar = n => {
    i = (n + figs.length) % figs.length;
    figs.forEach((f, k) => { f.classList.toggle('ver', k === i); f.setAttribute('aria-hidden', k !== i); });
    btns.forEach((b, k) => b.setAttribute('aria-current', k === i));
  };
  const programar = () => {
    clearInterval(timer);
    if (!pausado && !quieto.matches) timer = setInterval(() => mostrar(i + 1), ms);
  };
  btns.forEach((b, k) => b.addEventListener('click', () => { mostrar(k); programar(); }));
  pausa.addEventListener('click', () => {
    pausado = !pausado;
    hero.classList.toggle('pausa', pausado);
    pausa.setAttribute('aria-pressed', pausado);
    pausa.textContent = pausado ? pausa.dataset.on : pausa.dataset.off;
    programar();
  });
  quieto.addEventListener?.('change', programar);
  mostrar(0);
  programar();
})();
