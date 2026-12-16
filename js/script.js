(() => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo({top: 0, left: 0, behavior:'instant'});
  const row = document.querySelector('#peces');
  const scene = document.querySelector('.escena');
  const canvas = document.querySelector('#vent');
  const pen = canvas.getContext('2d');
  const second = document.querySelector('#el-meu-proces');
  const transformCanvas = document.querySelector('#transformacio');
  const textPen = transformCanvas.getContext('2d');
  const stage = document.querySelector('body > main');
  document.body.appendChild(transformCanvas);
  let pan = 0;
  let bodyPixels = [];
  let portraitStarted = false;
  const title = document.querySelector('#titol-final');
  let textPixels = [];
  const morphDuration = 1400;
  const travelDuration = 1100;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const gustStart = 600;
  const impact = gustStart + 450;
  let tiles = [];
  let metrics;
  let elapsed = 0;
  let startTime;
  let frame;
  let advanced = false;
  let locked = false;
  const titleHold = 150;
  const bodyDuration = 1300;
  const clamp = x => Math.max(0, Math.min(1, x));
  const smooth = x => x * x * (3 - 2 * x);

  function layout() {
    const width = scene.clientWidth, height = scene.clientHeight;
    const tileWidth = Math.max(8, Math.min(15, width * .010));
    const count = Math.ceil(width / (tileWidth + Math.max(10, Math.min(21, width * .016)))) + 1;
    const pitch = width / (count - 1);
    row.replaceChildren();
    tiles = Array.from({length: count}, (_, i) => {
      const tile = document.createElement('span');
      tile.className = 'peça';
      tile.style.left = `${i * pitch}px`;
      tile.style.setProperty('--amplada', `${tileWidth}px`);
      row.append(tile);
      return tile;
    });
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    pen.setTransform(ratio, 0, 0, ratio, 0, 0);
    transformCanvas.width = Math.round(width * ratio); transformCanvas.height = Math.round(height * ratio);
    textPen.setTransform(ratio, 0, 0, ratio, 0, 0);
    metrics = {width, height, pitch, tileWidth,
      // Start the horizontal travel exactly when the final domino finishes falling.
      scrollAt: impact + (tiles.length - 1) * 45 + 420,
      morphStart: impact + (tiles.length - 1) * 45 + 420};
    buildTitle();
    draw(elapsed);
  }
  function buildTitle() {
    const {width, height} = metrics;
    const heading = title.querySelector('h1');
    const subtitle = title.querySelector('p');
    const headingStyle = getComputedStyle(heading);
    const titleMeasure = document.createElement('canvas').getContext('2d');
    titleMeasure.font = `${headingStyle.fontWeight} 100px ${headingStyle.fontFamily}`;
    const widestWord = Math.max(...heading.textContent.split(' ').map(word => titleMeasure.measureText(word.toUpperCase()).width));
    const titleSize = Math.min(title.clientWidth / widestWord * 98, height * (matchMedia("(max-width: 650px)").matches ? .14 : .38));
    heading.style.fontSize = `${titleSize}px`;
    const headingWidth = heading.getBoundingClientRect().width;
    const measure = document.createElement('canvas').getContext('2d');
    const headingCss = getComputedStyle(heading);
    measure.font = `${headingCss.fontWeight} ${headingCss.fontSize} ${headingCss.fontFamily}`;
    measure.letterSpacing = headingCss.letterSpacing === 'normal' ? '0px' : headingCss.letterSpacing;
    const lines = [''];
    for (const word of heading.textContent.toUpperCase().split(' ')) {
      const last = lines.length - 1;
      const candidate = lines[last] ? lines[last] + ' ' + word : word;
      if (lines[last] && measure.measureText(candidate).width > headingWidth) lines.push(word);
      else lines[last] = candidate;
    }
    const lineMetrics = lines.map(line => measure.measureText(line));
    const headingInkLeft = Math.min(...lineMetrics.map(line => -line.actualBoundingBoxLeft));
    const headingInkRight = Math.max(...lineMetrics.map(line => line.actualBoundingBoxRight));
    const visibleHeadingWidth = headingInkRight - headingInkLeft;
    const subtitleStyle = getComputedStyle(subtitle);
    measure.letterSpacing = '0px';
    measure.font = `${subtitleStyle.fontWeight} 100px ${subtitleStyle.fontFamily}`;
    const reference = measure.measureText(subtitle.textContent);
    const subtitleSize = visibleHeadingWidth / (reference.actualBoundingBoxLeft + reference.actualBoundingBoxRight) * 100;
    subtitle.style.setProperty('--mida-subtitol', `${subtitleSize}px`);
    measure.font = `${subtitleStyle.fontWeight} ${subtitleSize}px ${subtitleStyle.fontFamily}`;
    const subtitleMetrics = measure.measureText(subtitle.textContent);
    subtitle.style.setProperty('--amplada-titol', `${subtitleMetrics.width + 1}px`);
    subtitle.style.left = `${headingInkLeft + subtitleMetrics.actualBoundingBoxLeft}px`;

    const mask = document.createElement('canvas');
    mask.width = width; mask.height = height;
    const ink = mask.getContext('2d');
    ink.fillStyle = '#111'; ink.textBaseline = 'alphabetic';
    const titleRect = title.getBoundingClientRect();
    for (const element of title.querySelectorAll('h1, p')) {
      const css = getComputedStyle(element);
      ink.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
      const rect = element.getBoundingClientRect();
      ink.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing;
      const content = css.textTransform === 'uppercase' ? element.textContent.toUpperCase() : element.textContent;
      const words = content.split(' ');
      let lines = [''];
      for (const word of words) {
        const last = lines.length - 1;
        const next = lines[last] ? lines[last] + ' ' + word : word;
        if (lines[last] && ink.measureText(next).width > rect.width) lines.push(word);
        else lines[last] = next;
      }
      const size = parseFloat(css.fontSize), lineHeight = parseFloat(css.lineHeight);
      lines.forEach((line, i) => {
        const x = rect.left - second.getBoundingClientRect().left;
        const glyph = ink.measureText(line);
        const ascent = glyph.fontBoundingBoxAscent ?? size * .8;
        const descent = glyph.fontBoundingBoxDescent ?? size * .2;
        const y = rect.top - second.getBoundingClientRect().top + i * lineHeight +
          (lineHeight - ascent - descent) / 2 + ascent;
        ink.fillText(line, x, y);
      });
    }
    const rgba = ink.getImageData(0, 0, width, height).data;
    textPixels = [];
    const step = width < 650 ? 2 : 3;
    for (let y = 0; y < height; y += step) for (let x = 0; x < width; x += step) {
      if (rgba[(y * width + x) * 4 + 3] > 80) textPixels.push({x: x + step/2, y: y + step/2, size: step});
    }
    textPixels.sort((a, b) => a.x - b.x || a.y - b.y);
  }
  function drawTitleMorph(time) {
    const progress = motion.matches ? 1 : clamp((time - metrics.morphStart) / morphDuration);
    const bodyStart = metrics.morphStart + morphDuration + titleHold;
    const morphTime = time - metrics.morphStart;
    const settled = motion.matches ? 1 : clamp((morphTime - travelDuration) / (morphDuration - travelDuration));
    title.style.opacity = String(settled);
    row.style.visibility = locked || motion.matches ? 'hidden' : 'visible';
    if (progress === 1) {
      textPen.clearRect(0, 0, metrics.width, metrics.height);
      if (time >= bodyStart || motion.matches) drawBodyMorph(time, bodyStart);
      return;
    }
    if (time < metrics.morphStart) return;
    textPen.clearRect(0, 0, metrics.width, metrics.height);
    const {width, height, pitch, tileWidth} = metrics;
    const tileHeight = row.clientHeight;
    const angle = 79 * Math.PI / 180;
    const total = textPixels.length;
    textPen.fillStyle = '#111';
    textPen.globalAlpha = 1 - settled;
    for (let i = 0; i < total; i++) {
      const target = textPixels[i];
      const piece = Math.min(tiles.length - 1, Math.floor(i / total * tiles.length));
      const cell = i % 30;
      const dx = -tileWidth + ((cell % 3) + .5) * tileWidth / 3;
      const dy = -tileHeight + (Math.floor(cell / 3) + .5) * tileHeight / 10;
      const sourceX = piece * pitch + tileWidth + dx * Math.cos(angle) - dy * Math.sin(angle);
      const sourceY = height * .58 + dx * Math.sin(angle) + dy * Math.cos(angle);
      const t = smooth(clamp(morphTime / travelDuration));
      const lift = 0;
      // Letter fragments belong to the incoming screen, so they enter from
      // the right while the fallen row visibly leaves with the first screen.
      const panelOffset = second.getBoundingClientRect().left;
      const x = sourceX + (target.x - sourceX) * t + panelOffset;
      const y = sourceY + (target.y - sourceY) * t + lift;
      const w = tileWidth / 3 + (target.size - tileWidth / 3) * t;
      const h = tileHeight / 10 + (target.size - tileHeight / 10) * t;
      textPen.save(); textPen.translate(x, y); textPen.rotate(angle * (1 - t));
      textPen.fillRect(-w/2, -h/2, w, h); textPen.restore();
    }
    textPen.globalAlpha = 1;
    scene.dataset.textPixels = String(total);
  }
  function drawBodyMorph(time, start) {
    const progress = motion.matches ? 1 : clamp((time-start)/bodyDuration);
    const portrait = document.querySelector('#retrat-canvas');
    const arrival = 1 - Math.pow(1 - progress, 3);
    const mobileEntry=window.matchMedia('(max-width:650px)').matches;
    portrait.style.transform=mobileEntry?`translateY(${(second.clientHeight + portrait.clientHeight)*(1-arrival)}px)`:`translateX(${(second.clientWidth + portrait.clientWidth)*(1-arrival)}px)`;
    portrait.style.opacity='1';
    second.classList.add('retrat-entrant');
    if(!portraitStarted) { portraitStarted=true; document.dispatchEvent(new Event('portrait-ready')); }
    const link=document.querySelector('#retrat-enllac');
    link.inert=progress<1;
    if(progress===1) second.classList.add('retrat-preparat');
    second.dataset.phase=progress===1?'retrat':'entrada-3d';
  }
  function drawWind(time) {
    const {width, height} = metrics;
    pen.clearRect(0, 0, width, height);
    if (motion.matches || locked) return;
    const age = time - gustStart;
    // Long, fine sweeping lines make the gust visible on the white screen.
    for (let i = 0; i < 13; i++) {
      const t = (age - i * 75) / 2300;
      if (t <= 0 || t >= 1) continue;
      const x = -width * .28 + t * width * 1.8;
      const y = height * .47 + Math.sin(i * 2.31) * row.clientHeight * .85;
      const length = width * (.12 + (i % 4) * .035);
      const curl = Math.sin(t * Math.PI) * (8 + i % 3 * 7);
      pen.strokeStyle = `rgba(125,135,141,${Math.sin(t * Math.PI) * .38})`;
      pen.lineWidth = i % 3 === 0 ? 1.7 : 1;
      pen.beginPath(); pen.moveTo(x-length, y);
      pen.bezierCurveTo(x-length*.5, y-curl, x-length*.22, y+curl, x, y);
      if (i % 3 === 0) pen.bezierCurveTo(x+18, y-2, x+20, y-19, x+6, y-16);
      pen.stroke();
    }
  }
  function draw(time) {
    drawWind(time);
    let fallen = 0;
    tiles.forEach((tile, i) => {
      const local = time - impact - i * 45;
      const fall = clamp(local / 420);
      // A tiny lean precedes the fall as the wind reaches the first tiles.
      const sway = i < 4 && local < 0 && local > -350 ? Math.sin((local+350)/350*Math.PI) * 3 : 0;
      tile.style.transform = `rotate(${smooth(fall) * 79 + sway}deg)`;
      if (fall === 1) fallen++;
    });
    scene.dataset.fallen = String(fallen);
    drawTitleMorph(time);
    scene.dataset.phase = time >= metrics.morphStart + morphDuration ? 'titol' : time >= metrics.morphStart ? 'recolocacio' : time < gustStart ? 'entrada' : time < impact ? 'vent' : 'domino';
  }
  function tick(now) {
    if (startTime === undefined) startTime = now - elapsed;
    elapsed = now - startTime;
    if (!advanced && elapsed >= metrics.scrollAt) {
      advanced = true;
      scene.dataset.advanced='true';
    }
    if (advanced && !locked && elapsed <= metrics.scrollAt + travelDuration + 50) {
      const travel=smooth(clamp((elapsed-metrics.scrollAt)/travelDuration));
      pan = metrics.width * travel;
      stage.style.transform = `translateX(${-pan}px)`;
    }
    if (advanced && !locked && elapsed >= metrics.scrollAt + travelDuration) lockSecondScreen();
    draw(elapsed);
    const finish = metrics.morphStart + morphDuration + titleHold + bodyDuration;
    if (elapsed < finish + 50) frame = requestAnimationFrame(tick);
  }
  function lockSecondScreen() {
    if (locked) return;
    locked = true;
    document.body.classList.add('segona-pantalla');
    pan = 0;
    stage.style.transform = 'none';
    scene.setAttribute('aria-hidden', 'true');
    scene.removeAttribute('tabindex');
    window.scrollTo({top:0,behavior:'instant'});
    second.dataset.locked='true';
  }
  function sync() {
    cancelAnimationFrame(frame); startTime = undefined;
    if (motion.matches) {
      elapsed = Math.max(elapsed, metrics.morphStart + morphDuration + titleHold + bodyDuration);
      lockSecondScreen();
      draw(elapsed);
      return;
    }
    frame = requestAnimationFrame(tick);
  }
  function skipIntro() {
    if (locked) return;
    cancelAnimationFrame(frame);
    advanced = true;
    elapsed = metrics.morphStart + morphDuration;
    lockSecondScreen();
    draw(elapsed);
    second.focus({preventScroll:true});
    sync();
  }
  scene.addEventListener('click', skipIntro);
  scene.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); skipIntro(); }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(frame); startTime = undefined; }
    else sync();
  });
  window.addEventListener('pageshow', () => { if (!advanced) window.scrollTo({top:0,behavior:'instant'}); });
  window.addEventListener('resize', layout);
  document.fonts.ready.then(layout);
  motion.addEventListener('change', sync);
  layout();
  if(location.hash==='#el-meu-proces'){
    advanced=true;
    elapsed=metrics.morphStart+morphDuration+titleHold+bodyDuration;
    lockSecondScreen();
    draw(elapsed);
  }
  sync();
})();


// Mateixa separació dels dos bocadillos respecte del centre del retrat.
(() => {
 const group=document.querySelector('.retrat-grup');
 const reference=document.querySelector('.bocadillo-recorregut');
 if(!group||!reference)return;
 const align=()=>group.style.setProperty('--bocadillo-vora-interior',(reference.offsetLeft+reference.offsetWidth)+'px');
 document.fonts.ready.then(align);
 window.addEventListener('resize',align);
 align();
})();
