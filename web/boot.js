(function () {
  try {
    var s = JSON.parse(localStorage.getItem('athar.v2') || '{}');
    var l = s && s.lang;
    if (!['ar', 'ur', 'id', 'en'].includes(l)) {
      var n = (navigator.language || 'en').slice(0, 2).toLowerCase();
      l = ['ar', 'ur', 'id'].includes(n) ? n : 'en';
    }
    var d = document.documentElement;
    d.lang = l;
    d.dir = (l === 'ar' || l === 'ur') ? 'rtl' : 'ltr';
  } catch (e) {}
})();
