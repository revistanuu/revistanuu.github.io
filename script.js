/* Revista NUU - barra superior, progresso de leitura e carrossel */
(function () {
  document.documentElement.classList.add('js');
  var bar = document.getElementById('bar'), prog = document.getElementById('prog');
  var leitura = document.body.hasAttribute('data-leitura'), t = false;
  function atualizar() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    bar.classList.toggle('on', leitura || y > window.innerHeight * 0.6);
    prog.style.width = leitura && h > 0 ? (y / h * 100) + '%' : '0';
    t = false;
  }
  window.addEventListener('scroll', function () {
    if (!t) { t = true; requestAnimationFrame(atualizar); }
  }, { passive: true });
  atualizar();

  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.carrossel').forEach(function (c) {
    var f = c.querySelector('.faixa'), a = c.querySelector('[data-ant]'), p = c.querySelector('[data-prox]'), n = c.querySelector('.cont'), s = f.children;
    function passo() { return s[0].getBoundingClientRect().width + (parseFloat(getComputedStyle(f).columnGap) || 16); }
    function mover(d) { f.scrollBy({ left: d * passo(), behavior: calmo ? 'auto' : 'smooth' }); }
    function upd() {
      n.textContent = (Math.round(f.scrollLeft / passo()) + 1) + ' / ' + s.length;
      a.disabled = f.scrollLeft < 4;
      p.disabled = f.scrollLeft + f.clientWidth >= f.scrollWidth - 4;
    }
    a.addEventListener('click', function () { mover(-1); });
    p.addEventListener('click', function () { mover(1); });
    f.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  });
})();
