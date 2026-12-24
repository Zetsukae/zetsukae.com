(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Line boil: re-seed the chalk noise a few times a second so the
     hand-drawn strokes shimmer like frame-by-frame animation. */
  var noise = document.getElementById('boil-noise');
  var seeds = [2, 7, 13, 21];
  var frame = 0;
  var timer = null;

  function startBoil() {
    if (!noise || timer || reduceMotion.matches || document.hidden) return;
    timer = setInterval(function () {
      frame = (frame + 1) % seeds.length;
      noise.setAttribute('seed', seeds[frame]);
    }, 220);
  }

  function stopBoil() {
    clearInterval(timer);
    timer = null;
  }

  function syncBoil() {
    stopBoil();
    startBoil();
  }

  document.addEventListener('visibilitychange', syncBoil);
  if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', syncBoil);
  startBoil();

  /* Launcher page: turn placeholders into downloads when config.js has a url. */
  var slots = document.querySelectorAll('[data-download]');
  if (!slots.length) return;

  var launcher = (window.ZETSUKAE && window.ZETSUKAE.launcher) || {};
  var available = 0;

  slots.forEach(function (slot) {
    var platform = slot.getAttribute('data-download');
    var entry = launcher[platform];
    if (!entry || !entry.url) return;

    var link = document.createElement('a');
    link.className = 'btn btn-star';
    link.href = entry.url;
    link.setAttribute('download', '');
    link.textContent = entry.button || 'Download for ' + slot.getAttribute('data-label');
    slot.replaceWith(link);
    available += 1;

    var card = link.parentNode;
    function add(tag, className, text, parent) {
      var part = document.createElement(tag);
      part.className = className;
      part.textContent = text;
      (parent || card).appendChild(part);
      return part;
    }
    if (entry.note) add('p', 'req dl-note', entry.note);
    if (entry.command) add('code', 'dl-command', entry.command);
    if (entry.other && entry.other.url) {
      var other = add('p', 'req dl-note dl-other', '');
      var second = add('a', '', entry.other.text, other);
      second.href = entry.other.url;
      second.setAttribute('download', '');
      if (entry.other.note) add('span', '', entry.other.note, other);
    }
  });

  var notice = document.getElementById('release-notice');
  if (notice && available > 0) notice.hidden = true;

  /* The version tag: a fixed number from config.js, or the newest release's tag.
     If the number can't be read, the tag simply stays away. */
  var version = document.getElementById('release-version');

  function showVersion(number) {
    if (!version || !number) return;
    version.textContent = 'Version ' + number;
    version.hidden = false;
  }

  if (available > 0) {
    if (launcher.version) {
      showVersion(launcher.version);
    } else if (launcher.latest && window.fetch) {
      fetch(launcher.latest, { headers: { Accept: 'application/vnd.github+json' } })
        .then(function (answer) { return answer.ok ? answer.json() : null; })
        .then(function (release) {
          var found = release && /(\d+(?:\.\d+)+)/.exec(release.tag_name || '');
          if (found) showVersion(found[1]);
        })
        .catch(function () {});
    }
  }

  /* Point out the visitor's own system. */
  var uaData = navigator.userAgentData;
  var ua = ((uaData && uaData.platform) || navigator.platform || '') + ' ' + navigator.userAgent;
  var mine = /android/i.test(ua) ? 'android' : /win/i.test(ua) ? 'windows' : /linux|x11/i.test(ua) ? 'linux' : null;
  var card = mine && document.querySelector('.dl[data-platform="' + mine + '"]');
  if (card) card.classList.add('is-yours');
})();
