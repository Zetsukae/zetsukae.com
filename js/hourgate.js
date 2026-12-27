(function () {
  'use strict';

  /* Old links end in .html. Show the clean address: /hourgate, not /hourgate.html. */
  var old = /^\/(index|launcher|hourgate)\.html$/.exec(location.pathname);
  if (old) history.replaceState(null, '', (old[1] === 'index' ? '/' : '/' + old[1]) + location.search + location.hash);

  /* The trailer: a note until data-from, then a Play plate. YouTube is only
     loaded once somebody presses Play. */
  var screen = document.getElementById('screen');
  var from = new Date(screen.getAttribute('data-from'));
  var video = screen.getAttribute('data-video');

  function play() {
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + video + '?autoplay=1&rel=0';
    frame.title = 'Hourgate trailer';
    frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
    frame.allowFullscreen = true;
    screen.textContent = '';
    screen.classList.add('playing');
    screen.appendChild(frame);
    frame.focus();
  }

  function openTrailer() {
    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'plate gold';
    button.textContent = 'Play the trailer';
    button.addEventListener('click', play);
    screen.textContent = '';
    screen.appendChild(button);
  }

  function checkTrailer() {
    var left = from - Date.now();
    if (left <= 0) openTrailer();
    else setTimeout(checkTrailer, Math.min(left + 1000, 3600000));
  }

  checkTrailer();

  /* The red tab hangs over the part of the page the visitor is in: the last part
     that has reached the upper third of the window. Parts whose tab is hidden on a
     phone, or that have none, count for the tab before them. */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tabs a[href^="#"]'));

  var block = document.createElement('span');
  block.className = 'block';
  tabs[0].parentNode.appendChild(block);

  function followPage() {
    var line = window.innerHeight / 3;
    var atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    var shown = tabs.filter(function (tab) { return tab.offsetParent !== null; });
    var open = shown[0];
    shown.forEach(function (tab) {
      var part = document.getElementById(tab.getAttribute('href').slice(1));
      if (atEnd || part.getBoundingClientRect().top <= line) open = tab;
    });
    tabs.forEach(function (tab) {
      tab.classList.toggle('open', tab === open);
      if (tab === open) tab.setAttribute('aria-current', 'true');
      else tab.removeAttribute('aria-current');
    });
    block.style.width = open.offsetWidth + 'px';
    block.style.transform = 'translateX(' + open.offsetLeft + 'px)';
  }

  window.addEventListener('scroll', followPage, { passive: true });
  window.addEventListener('resize', followPage);
  followPage();
  if (document.fonts) document.fonts.ready.then(followPage); // the tabs' widths change with the font
  setTimeout(function () { block.classList.add('moves'); }, 300); // in place first, then it slides

  /* The newest version's number. */
  fetch('https://api.github.com/repos/Zetsukae/Hourgate/releases/latest', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (answer) { return answer.ok ? answer.json() : null; })
    .then(function (release) {
      if (!release) return;
      var line = document.getElementById('version');
      line.textContent = 'Version ' + release.tag_name.replace(/^v/, '') + ', free, for Windows and Linux';
      line.hidden = false;
    })
    .catch(function () {});

  /* Point out the visitor's own system. */
  var ua = navigator.userAgent;
  var mine = /android/i.test(ua) ? null : /windows/i.test(ua) ? 'windows' : /linux|x11/i.test(ua) ? 'linux' : null;
  var card = mine && document.querySelector('[data-system="' + mine + '"]');
  if (card) card.classList.add('is-yours');
})();
