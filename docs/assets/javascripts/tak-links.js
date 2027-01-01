// "Open in ATAK" links only work on Android, so extra.css hides them unless
// this marks the page. An Android phone set to "Desktop site" is not detected.
var platform = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.userAgent;
if (/android/i.test(platform)) {
  document.documentElement.classList.add('tak-android');
}

// The new-tab plugin treats tak:// links as external, which leaves an empty
// browser tab behind when the link opens ATAK. Open them in the same tab.
document.addEventListener('click', function (event) {
  var link = event.target.closest && event.target.closest('a[href^="tak://"]');
  if (link) link.removeAttribute('target');
}, true);
