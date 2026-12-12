document.querySelectorAll('#retrat-canvas, canvas[data-portrait]').forEach(canvas => {
  const context = canvas.getContext('2d', {willReadFrequently: true});
  const portraitLink = document.querySelector('#retrat-enllac');
  let pointerPosition = null;
  function isBodyAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((clientX - rect.left) / rect.width * canvas.width);
    const y = Math.floor((clientY - rect.top) / rect.height * canvas.height);
    if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return false;
    return context.getImageData(x, y, 1, 1).data[3] >= 200;
  }
  function updateHover() {
    if (!portraitLink) return;
    const ready = document.querySelector('#el-meu-proces').classList.contains('retrat-preparat');
    const hit = ready && pointerPosition && isBodyAt(pointerPosition.x, pointerPosition.y);
    canvas.classList.toggle('sobre-figura', Boolean(hit));
  }
  if (portraitLink) {
    canvas.addEventListener('pointermove', event => { pointerPosition = {x:event.clientX,y:event.clientY}; updateHover(); });
    canvas.addEventListener('pointerleave', () => { pointerPosition = null; updateHover(); });
    portraitLink.addEventListener('click', event => {
      if (event.detail > 0 && !isBodyAt(event.clientX,event.clientY)) event.preventDefault();
    });
  }
  const fixedFront = canvas.dataset.view === 'front';
  const interactiveParts = canvas.dataset.interaction === 'parts';
  const pauseButton = document.querySelector('#aturar-retrat');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const model = window.efecteDominoPortrait;
  const style = getComputedStyle(document.documentElement);
  const bodyColor = style.getPropertyValue('--texto').trim();
  const legColor = canvas.dataset.leg === 'black' ? bodyColor : style.getPropertyValue('--acento').trim();
  const points = [];
  for (let index = 0; index < model.points.length; index += model.stride) {
    const data = model.points;
    const nx = data[index + 3];
    const ny = data[index + 4];
    const nz = data[index + 5];
    const normalLength = Math.hypot(nx, ny, nz) || 1;
    // Sparse, fixed gaps keep the portrait close to the pixel treatment in the reference.
    if ((index * 17 + data[index + 1] * 13 + 211) % 97 < 3 && !data[index + 7]) continue;
    points.push({
      x: -data[index], y: data[index + 1], z: data[index + 2],
      nx: -nx / normalLength, ny: ny / normalLength, nz: nz / normalLength,
      texture: data[index + 6] / 255,
      brace: data[index + 7] === 1
    });
  }

  if (canvas.dataset.leg === 'black') {
    // Build the uninjured leg from the healthy leg's geometry, not the brace.
    const healthyLeg = points.filter(point => point.x > 0 && point.y >= 15);
    for (let i = points.length - 1; i >= 0; i--) {
      if (points[i].x < 0 && points[i].y >= 15) points.splice(i, 1);
    }
    for (const point of healthyLeg) {
      point.brace = false;
      points.push({...point, x: -point.x, nx: -point.nx, brace: false});
    }
  }
  for (const point of points) {
    point.part = point.y < -37 ? 'cap' : point.y >= 15 ? 'cames' :
      point.y >= -32 && Math.abs(point.x) > 14 ? (point.x < 0 ? 'brac-dret' : 'brac-esquerre') : 'tors';
  }
  let expanded = false;
  let separation = 0;
  let splitFrom = 0;
  let splitStart = 0;
  function displayPoint(point) {
    if (!interactiveParts) return point;
    if (point.part === 'cap') return {...point, y: point.y - 6 * separation};
    if (point.part === 'cames') return {...point, y: point.y + 5 * separation};
    if (point.part.startsWith('brac')) return {...point, x: point.x + Math.sign(point.x) * 8 * separation, y: point.y - 1 * separation};
    return point;
  }
  let elapsed = 0;
  let previousTime = 0;
  let lastPaint = 0;
  let frame;
  let paused = reducedMotion.matches;
  let visible = false;
  let enabled = document.querySelector('#el-meu-proces').classList.contains('retrat-preparat');

  // Objectes amb contorn net i detalls, coherents amb la crossa.
  function drawCarry(back) {
    if(!canvas.hasAttribute('data-portrait'))return;
    const items=new Set((canvas.dataset.carry||'').split(','));
    context.save();context.scale(canvas.width/600,canvas.height/800);
    context.lineWidth=5;context.strokeStyle='#111111';context.lineCap='round';context.lineJoin='round';
    function shape(draw,fill='#F4D900'){context.beginPath();draw();if(fill){context.fillStyle=fill;context.fill();}context.stroke();}
    function line(x,y,z,w){shape(()=>{context.moveTo(x,y);context.lineTo(z,w);},null);}
    function box(x,y,w,h,r=8,fill='#F4D900'){shape(()=>context.roundRect(x,y,w,h,r),fill);}
    function oval(x,y,rx,ry,fill='#F4D900'){shape(()=>context.ellipse(x,y,rx,ry,0,0,Math.PI*2),fill);}
    if(!back){
      if(items.has('motxilla')){
        shape(()=>{context.moveTo(117,587);context.bezierCurveTo(117,565,149,565,149,587);},null);
        box(91,587,91,135,22);box(101,653,71,51,10);line(110,665,163,665);line(107,629,167,629);
      }
      if(items.has('bossa')){
        shape(()=>{context.moveTo(416,490);context.lineTo(416,464);context.bezierCurveTo(416,430,465,430,465,464);context.lineTo(465,490);},null);
        shape(()=>{context.moveTo(402,486);context.lineTo(480,486);context.lineTo(490,578);context.quadraticCurveTo(441,594,391,578);context.closePath();});line(408,504,474,504);
      }
      if(items.has('mobil')){box(143,389,45,80,8,'#111111');box(148,397,35,57,3,'#D9D6D2');context.fillStyle='#F4D900';context.beginPath();context.arc(165,461,3,0,Math.PI*2);context.fill();}
      if(items.has('got')){const cx=items.has('mobil')?104:173;
        shape(()=>{context.moveTo(cx-23,408);context.lineTo(cx+23,408);context.lineTo(cx+16,471);context.lineTo(cx-16,471);context.closePath();},'#F3F0EA');
        box(cx-27,399,54,10,3,'#111111');shape(()=>{context.moveTo(cx-20,430);context.lineTo(cx+20,430);context.lineTo(cx+18,453);context.lineTo(cx-18,453);context.closePath();});
      }
      if(items.has('caixa')){
        shape(()=>{context.moveTo(208,445);context.lineTo(300,425);context.lineTo(398,445);context.lineTo(398,545);context.lineTo(300,565);context.lineTo(208,545);context.closePath();});
        line(208,445,300,466);line(300,466,398,445);line(300,466,300,565);line(253,436,347,455);
      }
      if(items.has('paraigua')){
        const cx=466,base=225,r=85;
        shape(()=>{context.moveTo(cx-r,base);context.bezierCurveTo(cx-r,base-93,cx+r,base-93,cx+r,base);for(let n=3;n>=0;n--){const right=cx-r+(n+1)*r/2,left=cx-r+n*r/2;context.quadraticCurveTo((left+right)/2,base-21,left,base);}context.closePath();});
        shape(()=>{context.moveTo(cx,base-70);context.quadraticCurveTo(cx-42,base-48,cx-42,base);},null);shape(()=>{context.moveTo(cx,base-70);context.quadraticCurveTo(cx+42,base-48,cx+42,base);},null);
        line(cx,base-82,cx,base-70);shape(()=>{context.moveTo(cx,base);context.lineTo(cx,459);context.bezierCurveTo(cx,489,cx-32,489,cx-32,465);},null);
      }
      
    }
    context.restore();
  }
  function render() {
    if (interactiveParts) {
      const t = reducedMotion.matches ? 1 : Math.max(0, Math.min(1, (elapsed - splitStart) / 850));
      const ease = t * t * (3 - 2 * t);
      separation = splitFrom + ((expanded ? 1 : 0) - splitFrom) * ease;
      canvas.dataset.parts = separation > .99 ? 'separated' : separation < .01 ? 'joined' : 'moving';
    }
    const yaw = fixedFront ? 0 : elapsed * 0.0005;
    const pitch = 0.035;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosX = Math.cos(pitch);
    const sinX = Math.sin(pitch);
    const scale = canvas.height * 0.84 / model.height * (1 - separation * .06);
    context.clearRect(0, 0, canvas.width, canvas.height);
    // A ground projection points towards the body's front and turns with it.
    const floorY = canvas.height * .92;
    const shadowCells = new Set();
    const shadowScale = canvas.height * .84 / model.height;
    for (const point of points) {
      // Project the intact body: the ground shadow never breaks into parts.
      const x = point.x * cosY + point.z * sinY;
      const z = -point.x * sinY + point.z * cosY;
      const aboveGround = Math.max(0, model.height / 2 - point.y);
      const shadowX = canvas.width / 2 + x * shadowScale * .86 - sinY * aboveGround * 1.45;
      const shadowY = floorY + z * shadowScale * .13 + cosY * aboveGround * .27;
      shadowCells.add(`${Math.round(shadowX / 6)},${Math.round(shadowY / 4)}`);
    }
    context.fillStyle = 'rgba(17,17,17,.13)';
    for (const key of shadowCells) {
      const [x,y] = key.split(',').map(Number);
      context.fillRect(x*6,y*4,6,4);
    }
    context.fillStyle = 'rgba(17,17,17,.09)';
    context.beginPath();
    context.ellipse(canvas.width/2,floorY,canvas.width*.15,6,0,0,Math.PI*2);
    context.fill();
    // Rasterise the rotating volume onto a coarse screen grid. The reference
    // uses flat ink and negative space rather than shaded voxel faces.
    drawCarry(true);
    const cell = 9;
    const columns = Math.ceil(canvas.width / cell);
    const rows = Math.ceil(canvas.height / cell);
    const cells = new Map();

    for (let index = 0; index < points.length; index++) {
      const point = points[index];
      const displayed = displayPoint(point);
      const x = displayed.x * cosY + displayed.z * sinY;
      const z = -displayed.x * sinY + displayed.z * cosY;
      const y = displayed.y * cosX - z * sinX;
      const depth = displayed.y * sinX + z * cosX;
      const perspective = 260 / (260 + depth);
      const column = Math.round((canvas.width / 2 + x * scale * perspective) / cell);
      const row = Math.round((canvas.height * 0.49 + y * scale * perspective) / cell);
      if (column < 0 || column >= columns || row < 0 || row >= rows) continue;
      const key = row * columns + column;
      const existing = cells.get(key);
      if (!existing || depth < existing.depth) {
        cells.set(key, { column, row, depth, point });
      }
    }
    context.fillStyle = bodyColor;
    for (const { column, row, point } of cells.values()) {
      const hash = Math.abs(Math.sin(column * 127.1 + row * 311.7) * 43758.5453) % 1;
      const head = point.y < -model.height * 0.29;
      // Broad, irregular cutouts keep the face anonymous and the fabric graphic.
      const faceOpening = head && point.y > -model.height * 0.43 &&
        point.y < -model.height * 0.34 && hash < 0.58;
      const frontness = Math.max(0, -point.nz);
      const fabricOpening = !head && !point.brace &&
        (hash < (frontness > .4 ? .04 : .10) || (point.texture < 0.30 && hash < .16));
      const braceOpening = point.brace && row % 5 === 0 && hash < 0.72;
      if (faceOpening || fabricOpening || braceOpening) continue;
      // Colour is attached to the model's leg, so it follows every viewing angle.
      const injuredLeg = point.x < 0 && point.y >= 15;
      context.fillStyle = injuredLeg ? legColor : bodyColor;
      const animatePixels = fixedFront && !reducedMotion.matches;
      const phase = elapsed * .0012 + column * .71 + row * .37;
      const loose = animatePixels && hash > .89;
      const driftX = loose ? Math.sin(phase) * 4 : 0;
      const driftY = loose ? Math.cos(phase * .8) * 3 : 0;
      context.fillRect(column * cell + driftX, row * cell + driftY, cell, cell);
      if (animatePixels && hash > .985) {
        context.globalAlpha = .25 + .15 * Math.sin(phase);
        context.fillRect(column * cell + Math.sin(phase * .6) * 17,
          row * cell + Math.cos(phase * .7) * 13, cell * .55, cell * .55);
        context.globalAlpha = 1;
      }
    }
    drawCarry(false);
    canvas.dataset.angle = String(Math.round(yaw * 180 / Math.PI) % 360);
    updateHover();
  }

  function loop(time) {
    if (previousTime) elapsed += Math.min(time - previousTime, 80);
    previousTime = time;
    if (time - lastPaint >= 32) {
      render();
      lastPaint = time;
    }
    if (!paused && !document.hidden && visible && enabled) frame = requestAnimationFrame(loop);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    previousTime = 0;
    lastPaint = 0;
    if (pauseButton) pauseButton.textContent = paused ? 'Reprèn l’animació' : 'Atura l’animació';
    pauseButton?.setAttribute('aria-pressed', String(paused));
    render();
    if (!paused && !document.hidden && visible && enabled) frame = requestAnimationFrame(loop);
  }

  function toggleParts() {
    if (!interactiveParts) return;
    splitFrom = separation;
    splitStart = elapsed;
    expanded = !expanded;
    canvas.setAttribute('aria-expanded', String(expanded));
    canvas.setAttribute('aria-label', expanded ? 'Prem per tornar a unir el cos.' : 'Prem per separar la figura en cap, tors, braços i cames.');
    syncAnimation();
  }
  if (interactiveParts) {
    canvas.addEventListener('click', toggleParts);
    canvas.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggleParts(); }
    });
  }
  pauseButton?.addEventListener('click', () => {
    paused = !paused;
    syncAnimation();
  });
  document.addEventListener('visibilitychange', syncAnimation);
  document.addEventListener('portrait-inventory', syncAnimation);
  document.addEventListener('portrait-ready', () => { enabled = true; document.querySelector('#retrat-enllac')?.removeAttribute('tabindex'); syncAnimation(); });
  reducedMotion.addEventListener('change', () => {
    paused = reducedMotion.matches;
    syncAnimation();
  });
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    syncAnimation();
  }, { threshold: 0.1 }).observe(canvas);
  syncAnimation();
});
