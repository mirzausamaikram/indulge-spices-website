(function () {
  function setLang(lang) {
    document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
    var elements = document.querySelectorAll('[data-en]');

    for (var i = 0; i < elements.length; i++) {
      var element = elements[i];
      var value = lang === 'zh'
        ? element.getAttribute('data-zh')
        : element.getAttribute('data-en');

      if (value !== null && value !== '') {
        element.textContent = value;
      }
    }

    var englishButton = document.getElementById('lang-en');
    var chineseButton = document.getElementById('lang-zh');
    if (englishButton && chineseButton) {
      englishButton.classList.toggle('active', lang === 'en');
      chineseButton.classList.toggle('active', lang === 'zh');
      englishButton.setAttribute('aria-pressed', String(lang === 'en'));
      chineseButton.setAttribute('aria-pressed', String(lang === 'zh'));
    }
  }

  document.getElementById('lang-en').addEventListener('click', function () {
    setLang('en');
  });
  document.getElementById('lang-zh').addEventListener('click', function () {
    setLang('zh');
  });

  var filterButtons = document.querySelectorAll('.menu-filter button');
  var categories = document.querySelectorAll('.menu-category');

  for (var i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');

      for (var j = 0; j < filterButtons.length; j++) {
        var isActive = filterButtons[j] === this;
        filterButtons[j].classList.toggle('active', isActive);
        filterButtons[j].setAttribute('aria-pressed', String(isActive));
      }

      for (var k = 0; k < categories.length; k++) {
        var matches = filter === 'all'
          || categories[k].getAttribute('data-cat') === filter;
        categories[k].style.display = matches ? '' : 'none';
      }
    });
  }
})();
