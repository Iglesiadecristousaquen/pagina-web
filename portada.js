// Portada: versículos que se turnan solos (también con "reducir movimiento",
// porque solo cambian de opacidad) y un ícono pequeño para pausar.
(() => {
  const hero = document.querySelector('.hero');
  const versos = document.getElementById('versos');
  if (!hero || !versos) return;
  const figs = [...versos.querySelectorAll('figure')];
  const puntos = document.getElementById('puntos');
  const ico = {
    pausa: '<svg viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M2 1h3v10H2zM7 1h3v10H7z"/></svg>',
    seguir: '<svg viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M2 1l9 5-9 5z"/></svg>'
  };
  const ms = 9000;
  let i = 0, timer = 0, pausado = false;

  const pausa = document.createElement('button');
  pausa.type = 'button';
  pausa.className = 'pausa-btn';
  pausa.setAttribute('aria-label', puntos.dataset.pausa);
  pausa.setAttribute('aria-pressed', 'false');
  pausa.innerHTML = ico.pausa;
  puntos.append(pausa);
  const mostrar = n => {
    i = (n + figs.length) % figs.length;
    figs.forEach((f, k) => { f.classList.toggle('ver', k === i); f.setAttribute('aria-hidden', k !== i); });
  };
  const programar = () => {
    clearInterval(timer);
    if (!pausado) timer = setInterval(() => mostrar(i + 1), ms);
  };
  pausa.addEventListener('click', () => {
    pausado = !pausado;
    hero.classList.toggle('pausa', pausado);
    pausa.setAttribute('aria-pressed', pausado);
    pausa.innerHTML = pausado ? ico.seguir : ico.pausa;
    programar();
  });
  mostrar(0);
  programar();
})();
