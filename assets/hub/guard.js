/* TSA | Guarda das apresentações
   Incluído no <head> de cada apresentação.
   1. Sem a senha digitada na página central (nesta aba), volta para a página central.
      Aberta pelo arquivo (dois cliques, sem internet), não pede nada.
   2. Coloca um botão discreto no canto superior esquerdo que volta para a página central. */
(function () {
  var CHAVE = 'tsa-acesso';
  var HASH = '85396d3e9aaa12e3e4a89f8e747736e7a3347751597197493ec987e286edbf9d';
  var raiz = new URL('../../', document.currentScript.src).href;
  if (location.protocol === 'file:') raiz += 'index.html';

  if (location.protocol !== 'file:') {
    var ok = false;
    try { ok = sessionStorage.getItem(CHAVE) === HASH; } catch (e) {}
    if (!ok) {
      location.replace(raiz);
      return;
    }
  }

  function botao() {
    var css = document.createElement('style');
    css.textContent =
      '#tsa-voltar{position:fixed;top:0;left:0;z-index:2147483000;width:30px;height:30px;padding:0;margin:0;' +
      'border:0;border-radius:0 0 10px 0;background:rgba(127,127,127,.18);color:#fff;cursor:pointer;' +
      'opacity:.07;transition:opacity .25s;display:grid;place-items:center;-webkit-tap-highlight-color:transparent}' +
      '#tsa-voltar:hover,#tsa-voltar:focus-visible{opacity:.75;outline:none}' +
      '#tsa-voltar svg{width:14px;height:14px;display:block}';
    document.head.appendChild(css);

    var b = document.createElement('button');
    b.id = 'tsa-voltar';
    b.type = 'button';
    b.title = 'Voltar às apresentações';
    b.setAttribute('aria-label', 'Voltar às apresentações');
    b.innerHTML = '<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">' +
      '<rect x="1" y="1" width="6" height="6" rx="1"/><rect x="9" y="1" width="6" height="6" rx="1"/>' +
      '<rect x="1" y="9" width="6" height="6" rx="1"/><rect x="9" y="9" width="6" height="6" rx="1"/></svg>';
    ['pointerdown', 'mousedown', 'touchstart'].forEach(function (t) {
      b.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true });
    });
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault();
      if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
      location.href = raiz;
    });
    document.body.appendChild(b);
  }

  if (document.body) botao();
  else document.addEventListener('DOMContentLoaded', botao);
})();
