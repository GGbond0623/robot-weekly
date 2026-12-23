/* Robot Weekly image loader: per-issue base64 data files, loaded on demand. */
(function () {
  var VERSION = '20261223b';
  var loaded = {}, loading = {};
  function groupOf(key) { return key === 'hero' ? 'hero' : key.slice(0, 8); }
  function apply(group) {
    var data = (window.RW_IMAGES || {})[group] || {};
    document.querySelectorAll('img[data-rw-img]').forEach(function (img) {
      var key = img.getAttribute('data-rw-img');
      if (groupOf(key) === group && data[key] && img.getAttribute('src') !== data[key]) {
        img.src = data[key];
      }
    });
  }
  function load(group) {
    if (!group || loaded[group]) { apply(group); return; }
    if (loading[group]) return;
    loading[group] = true;
    var s = document.createElement('script');
    s.src = 'assets/img/' + group + '.js?v=' + VERSION;
    s.async = true;
    s.onload = function () { loaded[group] = true; apply(group); };
    s.onerror = function () { loading[group] = false; };
    document.head.appendChild(s);
  }
  function loadImg(img) { load(groupOf(img.getAttribute('data-rw-img'))); }
  function loadHash() {
    if (!location.hash) return;
    var el = document.getElementById(location.hash.slice(1));
    if (!el) return;
    var imgs = el.tagName === 'IMG' ? [el] : el.querySelectorAll('img[data-rw-img]');
    imgs.forEach(loadImg);
    var d = el.closest ? el.closest('details') : null;
    if (d && !d.open) d.open = true;
  }
  function init() {
    var imgs = document.querySelectorAll('img[data-rw-img]');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { loadImg(e.target); io.unobserve(e.target); }
        });
      }, { rootMargin: '900px 0px' });
      imgs.forEach(function (img) { io.observe(img); });
    } else {
      imgs.forEach(loadImg);
    }
    document.querySelectorAll('details').forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) d.querySelectorAll('img[data-rw-img]').forEach(loadImg);
      });
    });
    loadHash();
  }
  window.addEventListener('hashchange', loadHash);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
