// The new-tab plugin treats tak:// links as external, which leaves an empty
// browser tab behind when the link opens ATAK. Open them in the same tab.
document.addEventListener('click', function (event) {
  var link = event.target.closest && event.target.closest('a[href^="tak://"]');
  if (link) link.removeAttribute('target');
}, true);
