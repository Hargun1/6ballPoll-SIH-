(function(){
  function getBasePath(){
    var scriptEl = document.currentScript;
    var src = scriptEl && scriptEl.src ? scriptEl.src : '';
    // Remove trailing /theme/theme.js
    var idx = src.lastIndexOf('/theme/theme.js');
    if(idx !== -1) return src.substring(0, idx + 1); // includes trailing slash
    // Fallback: try location path
    var loc = window.location.pathname;
    var hackIdx = loc.indexOf('6BallPoolHack');
    if(hackIdx !== -1){
      return loc.substring(0, loc.indexOf('6BallPoolHack') + '6BallPoolHack'.length) + '/';
    }
    return './';
  }

  var BASE = getBasePath();

  function injectHTML(targetSelector, url){
    return fetch(url, { cache: 'no-store' })
      .then(function(r){ return r.text(); })
      .then(function(html){
        var target = document.querySelector(targetSelector);
        if(target){ target.insertAdjacentHTML('afterbegin', html); }
      })
      .catch(function(){ /* non-fatal */ });
  }

  function ensureBodyThemed(){
    if(!document.body.classList.contains('themed')){
      document.body.classList.add('themed');
    }
  }

  function injectYear(){
    var y = document.getElementById('year');
    if(y){ y.textContent = new Date().getFullYear(); }
  }

  function rewriteInternalLinks(){
    var map = {
      'home': BASE + 'index.html',
      'vr': BASE + 'arvr/index.html',
      'market': BASE + 'jharkhand-marketplace/index.html',
      'feedback': BASE + 'Feedback/index.html',
      'guide': BASE + 'Guide%20Verification/index.html',
      'vote': BASE + 'blockchain-vs/frontend/index.html',
      'accessibility': BASE + 'phsih - Copy (2)/index.html'
    };
    document.querySelectorAll('[data-href]')
      .forEach(function(a){ var key = a.getAttribute('data-href'); if(map[key]) a.setAttribute('href', map[key]); });
  }

  function injectStylesheet(){
    if(document.getElementById('jh-theme-css')) return;
    var link = document.createElement('link');
    link.id = 'jh-theme-css';
    link.rel = 'stylesheet';
    link.href = BASE + 'theme/theme.css';
    document.head.appendChild(link);
  }

  function init(){
    injectStylesheet();
    ensureBodyThemed();
    var hasOwnHeader = !!document.querySelector('.header');
    var hasOwnFooter = !!document.querySelector('.footer');
    var chain = Promise.resolve();
    if(!hasOwnHeader){
      chain = chain.then(function(){ return injectHTML('body', BASE + 'theme/navbar.html'); });
    }
    if(!hasOwnFooter){
      chain = chain.then(function(){ return injectHTML('body', BASE + 'theme/footer.html'); });
    }
    chain.then(function(){ rewriteInternalLinks(); injectYear(); });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();


