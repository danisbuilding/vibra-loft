(function () {
  // Hero: cross-fade through the photos
  var imgs = document.querySelectorAll('.hero-imgs img');
  var label = document.querySelector('.hero-label');
  var dotsBox = document.querySelector('.hero-dots');
  var h = 0, timer;
  imgs.forEach(function (img, i) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', 'Show ' + img.alt);
    b.appendChild(document.createElement('span'));
    b.addEventListener('click', function () { clearInterval(timer); show(i); });
    dotsBox.appendChild(b);
  });
  var dots = dotsBox.querySelectorAll('button');
  function show(i) {
    imgs[h].classList.remove('on'); dots[h].classList.remove('on');
    h = i;
    imgs[h].removeAttribute('loading');
    imgs[h].classList.add('on'); dots[h].classList.add('on');
    label.textContent = imgs[h].alt;
  }
  dots[0].classList.add('on');
  timer = setInterval(function () { show((h + 1) % imgs.length); }, 5500);

  // Carousel
  var track = document.querySelector('.track');
  var items = track.children;
  var prev = document.querySelector('.ar.prev'), next = document.querySelector('.ar.next');
  var cnum = document.querySelector('.cnum');
  var c = 0;
  function step() { return items[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0); }
  function maxIndex() {
    var visible = Math.max(1, Math.floor(track.parentElement.clientWidth / step()));
    return Math.max(0, items.length - visible);
  }
  function go(i) {
    c = Math.max(0, Math.min(maxIndex(), i));
    track.style.transform = 'translateX(' + (-c * step()) + 'px)';
    cnum.textContent = String(c + 1).padStart(2, '0');
    prev.disabled = c === 0; next.disabled = c === maxIndex();
  }
  prev.addEventListener('click', function () { go(c - 1); });
  next.addEventListener('click', function () { go(c + 1); });
  window.addEventListener('resize', function () { go(c); });

  // Swipe on touch screens
  var x0 = null;
  track.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(c + (dx < 0 ? 1 : -1));
    x0 = null;
  });
  go(0);
})();
