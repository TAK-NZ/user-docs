// Training videos: picks which version to show (app, computer or ATAK) and plays it.
(function () {
  var KEY = 'tak-video-client';
  var phone = window.matchMedia('(max-width: 44.9375em), (hover: none) and (pointer: coarse)');

  function current() {
    var hash = location.hash.match(/^#(app|computer|atak)$/);
    return hash ? hash[1] : localStorage.getItem(KEY) || (phone.matches ? 'app' : 'computer');
  }

  // The first of these that `root` has. A phone has no use for the computer videos.
  function choose(root, picked) {
    return [picked, 'app', 'computer', 'atak'].find(function (c) {
      return !(phone.matches && c === 'computer') && root.querySelector('[data-client="' + c + '"]');
    });
  }

  function apply(picked) {
    // One choice for the whole library page, so a topic without that version is hidden.
    // A single video on a how-to page falls back to a version it does have.
    var library = document.querySelector('.tak-vgrid') && choose(document, picked);
    document.querySelectorAll('.tak-videos').forEach(function (box) {
      var show = library || choose(box, picked);
      box.querySelectorAll('[data-client]').forEach(function (card) { card.hidden = card.dataset.client !== show; });
      var switcher = box.querySelector('.tak-vswitch');
      if (switcher) {
        var buttons = switcher.querySelectorAll('[data-pick]');
        buttons.forEach(function (button) {
          button.hidden = phone.matches && button.dataset.pick === 'computer';
          button.setAttribute('aria-pressed', String(button.dataset.pick === show));
        });
        switcher.hidden = switcher.querySelectorAll('[data-pick]:not([hidden])').length < 2;
      }
      if (box.classList.contains('tak-vgrid')) {
        var empty = !box.querySelector('[data-client]:not([hidden])');
        box.hidden = empty;
        var heading = box.previousElementSibling;
        if (heading && heading.tagName === 'H2') {
          heading.hidden = empty;
          document.querySelectorAll('.md-nav--secondary a[href$="#' + heading.id + '"]').forEach(function (link) {
            link.parentElement.hidden = empty;
          });
        }
      }
    });
  }

  function play(card) {
    var dialog = document.createElement('dialog');
    dialog.className = 'tak-vdialog ' + (card.classList.contains('tak-vshape-portrait') ? 'tak-vshape-portrait' : 'tak-vshape-landscape');
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = '\u00d7';
    close.setAttribute('aria-label', 'Close');
    var video = document.createElement('video');
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.src = card.href;
    dialog.append(close, video);
    dialog.addEventListener('click', function (e) { if (e.target === dialog || e.target === close) dialog.close(); });
    dialog.addEventListener('close', function () { dialog.remove(); });
    document.body.appendChild(dialog);
    dialog.showModal();
  }

  // Capture phase, so instant navigation does not treat a video link as a page.
  document.addEventListener('click', function (e) {
    var pick = e.target.closest('[data-pick]');
    if (pick) {
      localStorage.setItem(KEY, pick.dataset.pick);
      if (/^#(app|computer|atak)$/.test(location.hash)) history.replaceState(history.state, '', location.pathname);
      apply(pick.dataset.pick);
      return;
    }
    var card = e.target.closest('.tak-vcard');
    if (card && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      play(card);
    }
  }, true);

  phone.addEventListener('change', function () { apply(current()); });

  document$.subscribe(function () {
    document.querySelectorAll('.tak-vdialog').forEach(function (dialog) { dialog.remove(); });
    apply(current());
  });
})();
