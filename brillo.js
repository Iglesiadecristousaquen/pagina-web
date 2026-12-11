/* Brillo suave que sigue al cursor sobre las tarjetas .expect. Solo con mouse; nada en celular ni con "reducir movimiento". */
(function(){
  var fine = window.matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  document.querySelectorAll('.expect').forEach(function(g){
    var cards = g.querySelectorAll('article'), area = g.closest('section') || g, frame = 0, px = 0, py = 0;
    function paint(){
      frame = 0;
      cards.forEach(function(c){
        var b = c.getBoundingClientRect();
        c.style.setProperty('--cx', (px - b.left) + 'px');
        c.style.setProperty('--cy', (py - b.top) + 'px');
      });
    }
    area.addEventListener('pointermove', function(e){
      if (e.pointerType !== 'mouse' || !fine.matches) return;
      px = e.clientX; py = e.clientY;
      g.style.setProperty('--on', 1);
      if (!frame) frame = requestAnimationFrame(paint);
    });
    area.addEventListener('pointerleave', function(){ g.style.setProperty('--on', 0); });
  });
})();
