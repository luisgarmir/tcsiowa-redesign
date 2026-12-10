(function () {
  "use strict";

  var capsSection = document.getElementById("capabilities");
  var canvas = document.querySelector(".fixed-video-bg");
  if (!capsSection || !canvas || !("getContext" in canvas)) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return; // CSS hides the canvas; the section's own gradient background stands in.

  var heroCopy = document.querySelector(".hero-copy");
  if (heroCopy) {
    // Let the initial .reveal fade-in play with its normal CSS transition,
    // then drop it so the scroll-tied fade-out below applies immediately
    // per frame instead of lagging behind a .7s transition.
    var dropTransition = function () { heroCopy.style.transition = "none"; };
    heroCopy.addEventListener("transitionend", dropTransition, { once: true });
    setTimeout(dropTransition, 1200);
  }

  var ctx = canvas.getContext("2d");
  var frameCount = parseInt(capsSection.getAttribute("data-frame-count"), 10) || 1;
  var basePath = "/tcsiowa-redesign/assets/images/cnc-scrub/frame-";
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var STEP = (saveData || window.matchMedia("(max-width: 767px)").matches) ? 2 : 1;
  var frames = new Array(frameCount);
  var loaded = new Array(frameCount).fill(false);
  var lastDrawn = -1;
  var ticking = false;

  // The footage's cutting action sits right-of-center in the 16:9 frame.
  // On narrow/tall screens a centered cover-fit crop hides it entirely, so
  // bias the crop toward that focal point instead of the image center.
  // (Clamped in drawFrame, so this is a no-op once the frame barely needs cropping.)
  var FOCAL_X = 0.66;

  function pad(n) {
    var s = String(n);
    return s.length >= 3 ? s : ("000" + s).slice(-3);
  }

  function loadFrame(i) {
    if (i < 0 || i >= frameCount || frames[i]) return;
    var img = new Image();
    img.decoding = "async";
    img.onload = function () {
      loaded[i] = true;
      scheduleUpdate();
    };
    img.src = basePath + pad(i + 1) + ".jpg";
    frames[i] = img;
  }

  function nearestLoaded(target) {
    if (loaded[target]) return target;
    for (var d = 1; d < frameCount; d++) {
      if (target - d >= 0 && loaded[target - d]) return target - d;
      if (target + d < frameCount && loaded[target + d]) return target + d;
    }
    return -1;
  }

  function drawFrame(i) {
    var img = frames[i];
    if (!img || !loaded[i]) return;
    var cw = canvas.width, ch = canvas.height;
    var iw = img.naturalWidth, ih = img.naturalHeight;
    if (!cw || !ch || !iw || !ih) return;
    var scale = Math.max(cw / iw, ch / ih);
    var dw = iw * scale, dh = ih * scale;
    var dx = Math.min(0, Math.max(cw - dw, cw / 2 - dw * FOCAL_X));
    var dy = (ch - dh) / 2;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawn = i;
  }

  function resizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    if (lastDrawn >= 0) drawFrame(lastDrawn);
  }

  // Plays through once as the section scrolls by: 0 when its top just
  // reaches the bottom of the viewport (about to enter), 1 when its bottom
  // reaches the top of the viewport (about to leave). No pinning involved.
  function progress() {
    var rect = capsSection.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var span = rect.height + vh;
    if (span <= 0) return 0;
    return Math.min(1, Math.max(0, (vh - rect.top) / span));
  }

  // Fades/vanishes the hero copy as it scrolls up past the top of the
  // viewport: fully visible at rect.top >= 0, fully gone once it has
  // scrolled a further distance equal to its own height.
  function heroFadeProgress() {
    if (!heroCopy) return 0;
    var rect = heroCopy.getBoundingClientRect();
    if (rect.height <= 0) return 0;
    return Math.min(1, Math.max(0, -rect.top / rect.height));
  }

  function update() {
    ticking = false;
    var idx = Math.min(frameCount - 1, Math.round(progress() * (frameCount - 1)));
    idx = Math.min(frameCount - 1, Math.round(idx / STEP) * STEP);
    loadFrame(idx);
    loadFrame(idx + STEP);
    var drawIdx = nearestLoaded(idx);
    if (drawIdx >= 0) drawFrame(drawIdx);

    if (heroCopy) {
      var p = heroFadeProgress();
      heroCopy.style.opacity = String(1 - p);
      heroCopy.style.transform = "translateY(" + (-p * 40) + "px)";
    }
  }

  function scheduleUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  loadFrame(0);
  resizeCanvas();
  update();

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", function () {
    resizeCanvas();
    scheduleUpdate();
  });

  // Fire the remaining frame requests right away rather than trickling them
  // in, so the cache is warm well before a normal-speed scroll reaches them.
  // Phones and data-saver connections fetch every other frame (~2MB instead
  // of ~4MB); on a small screen the difference in smoothness isn't visible.
  for (var i = STEP; i < frameCount; i += STEP) loadFrame(i);
})();
