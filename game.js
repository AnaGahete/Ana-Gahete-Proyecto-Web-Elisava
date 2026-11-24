(() => {
  const canvas = document.querySelector('#game');
  const ctx = canvas.getContext('2d');
  const overlay = document.querySelector('#overlay');
  const action = document.querySelector('#action');
  const pauseButton = document.querySelector('#pause');
  const jumpButton = document.querySelector('#jump');
  const recovery = new URLSearchParams(window.location.search).get('mode') === 'recuperacio';
  const levelNumber = recovery ? 2 : 1;
  const stageNames = recovery
    ? ['Hospital', 'Casa', 'Rehabilitació', 'Gimnàs adaptat']
    : ['Carrer', 'Parc', 'Esport', 'Vida activa'];
  if (recovery) {
    document.title = 'Nivell 2 · Durant la recuperació — Efecte Dominó';
    document.body.classList.add('recovery');
    document.querySelector('.level-heading .eyebrow').textContent = 'Nivell 2';
    document.querySelector('h1').textContent = 'Durant la recuperació';
    document.querySelector('.level-heading > p').innerHTML = 'Adaptació, tractament<br>i recuperació.';
    document.querySelector('#dialog-label').textContent = stageNames.join(' · ');
    document.querySelector('#dialog-title').textContent = 'Cada salt compta.';
    document.querySelector('#dialog-text').textContent = 'Avances més lent i el salt és més curt. Ajusta el moment de saltar amb espai, clic o tocant la pantalla.';
  }
  const stageLength = 2000;
  const finish = stageLength * stageNames.length;
  const ground = 430;
  const playerX = 150;
  const radius = 23;
  const speed = recovery ? 180 : 260;
  const gravity = 1800;
  const jumpSpeed = recovery ? -570 : -650;
  const obstacles = [];
  for (let x = 700, index = 0; x < finish - 240; x += 390 + (index % 3) * 50, index++) {
    obstacles.push({
      x,
      width: recovery ? (index % 3 === 2 ? 54 : 30) : (index % 3 === 2 ? 66 : 32),
      height: recovery ? 44 : 36,
      block: recovery && index % 4 === 3
    });
  }
  let state = 'ready';
  let distance = 0;
  let y = ground - radius;
  let velocity = 0;
  let attempts = 1;
  let elapsed = 0;
  let stage = 0;
  let previousTime = 0;
  let frameId;

  function announce(message) {
    document.querySelector('#announcement').textContent = message;
  }

  function updateStats() {
    const seconds = Math.floor(elapsed);
    document.querySelector('#time').textContent = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
    document.querySelector('#attempts').textContent = attempts;
    const progress = Math.min(100, Math.floor(distance / finish * 100));
    document.querySelector('#progress').textContent = `${progress} %`;
    document.querySelector('#progress-bar').style.width = `${progress}%`;
    document.querySelector('#stage').textContent = `0${stage + 1} · ${stageNames[stage]}`;
  }

  function showDialog(label, title, text, button) {
    document.querySelector('#dialog-label').textContent = label;
    document.querySelector('#dialog-title').textContent = title;
    document.querySelector('#dialog-text').textContent = text;
    action.textContent = button;
    overlay.hidden = false;
    pauseButton.disabled = true;
    jumpButton.disabled = true;
    announce(title);
    action.focus();
  }

  function start() {
    if (state === 'dead' || state === 'won') {
      attempts = state === 'won' ? 1 : attempts + 1;
      if (state === 'won') elapsed = 0;
      distance = 0;
      y = ground - radius;
      velocity = 0;
      stage = 0;
    }
    state = 'running';
    overlay.hidden = true;
    pauseButton.disabled = false;
    jumpButton.disabled = false;
    canvas.focus({ preventScroll: true });
    previousTime = 0;
    updateStats();
    cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(loop);
  }

  function jump() {
    if (state === 'running' && y >= ground - radius - 0.1) velocity = jumpSpeed;
  }

  function pause() {
    if (state !== 'running') return;
    state = 'paused';
    cancelAnimationFrame(frameId);
    showDialog('Fem una pausa', 'Al teu ritme.', 'El temps queda aturat. Continua quan vulguis.', 'Continuar');
  }

  function step(dt) {
    distance += speed * dt;
    elapsed += dt;
    velocity += gravity * dt;
    y = Math.min(ground - radius, y + velocity * dt);
    if (y === ground - radius) velocity = 0;
    const nextStage = Math.min(3, Math.floor(distance / stageLength));
    if (stage !== nextStage) {
      stage = nextStage;
      announce(`Tram ${stage + 1}. ${stageNames[stage]}.`);
    }
    for (const obstacle of obstacles) {
      const x = obstacle.x - distance;
      // Inset collision bounds make near-edge jumps forgiving.
      if (playerX + 15 > x + 6 && playerX - 15 < x + obstacle.width - 6 && y + 17 > ground - obstacle.height + 10) {
        state = 'dead';
        showDialog('Torna-ho a provar', 'Un altre salt!', 'Has tocat un obstacle. El recorregut torna a començar.', 'Reintentar');
        break;
      }
    }
    if (state === 'running' && distance >= finish) {
      distance = finish;
      state = 'won';
      showDialog(`Nivell ${levelNumber} completat`, 'Has arribat!', `Has completat el recorregut en ${Math.round(elapsed)} segons i ${attempts} ${attempts === 1 ? 'intent' : 'intents'}.`, 'Tornar a jugar');
    }
    updateStats();
  }

  function roundedRect(x, y, w, h, radius, fill, stroke) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }

  function tree(x, base, scale = 1) {
    ctx.save();
    ctx.translate(x, base);
    ctx.scale(scale, scale);
    roundedRect(-9, -150, 18, 150, 4, '#ab6b4b', '#343e2a');
    ctx.fillStyle = '#7eaf4e';
    ctx.strokeStyle = '#3e632f';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-28, -171, 44, 0, Math.PI * 2);
    ctx.arc(25, -190, 49, 0, Math.PI * 2);
    ctx.arc(46, -150, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function bench(x) {
    roundedRect(x, 341, 90, 15, 4, '#d69b59', '#705337');
    roundedRect(x, 363, 90, 12, 4, '#d69b59', '#705337');
    ctx.fillStyle = '#705337';
    ctx.fillRect(x + 10, 375, 7, 35);
    ctx.fillRect(x + 74, 375, 7, 35);
  }

  function drawRecoveryBackdrop() {
    const walls = ['#e2dce0', '#f5d4b9', '#dddde3', '#d6dce1'];
    ctx.fillStyle = walls[stage];
    ctx.fillRect(0, 0, 1000, 560);
    ctx.fillStyle = '#f8eee2';
    ctx.fillRect(0, 0, 1000, 28);
    ctx.fillStyle = stage === 1 ? '#e7b994' : '#bcb5bd';
    ctx.fillRect(0, 342, 1000, 88);
    ctx.strokeStyle = '#faf2e7';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 342); ctx.lineTo(1000, 342); ctx.stroke();

    for (let i = -1; i < 4; i++) {
      const x = i * 420 - (distance * 0.22 % 420);
      if (stage === 0) {
        // Hospital doors, medical sign and a wheeled walking frame.
        roundedRect(x + 40, 125, 166, 218, 5, '#a7adb7', '#8a8791');
        roundedRect(x + 50, 136, 68, 195, 3, '#d7e7e9');
        roundedRect(x + 126, 136, 68, 195, 3, '#c7dde4');
        roundedRect(x + 240, 135, 62, 62, 8, '#fff7ea', '#a99ca1');
        ctx.fillStyle = '#d34f51';
        ctx.fillRect(x + 264, 147, 14, 38);
        ctx.fillRect(x + 252, 159, 38, 14);
        ctx.strokeStyle = '#7f8793';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(x + 274, 329); ctx.lineTo(x + 281, 260);
        ctx.lineTo(x + 348, 260); ctx.lineTo(x + 356, 329);
        ctx.moveTo(x + 280, 286); ctx.lineTo(x + 350, 286); ctx.stroke();
        roundedRect(x + 262, 48, 126, 12, 5, '#fff9ed', '#beb7bc');
      } else if (stage === 1) {
        // A warm domestic room with a sofa, hanging lamp and plant.
        roundedRect(x + 40, 251, 153, 83, 16, '#dba178', '#ad785b');
        roundedRect(x + 52, 267, 61, 43, 10, '#efbc94');
        roundedRect(x + 120, 267, 61, 43, 10, '#efbc94');
        roundedRect(x + 28, 285, 27, 53, 9, '#dba178', '#ad785b');
        roundedRect(x + 180, 285, 27, 53, 9, '#dba178', '#ad785b');
        ctx.fillStyle = '#a27659';
        ctx.fillRect(x + 55, 338, 9, 18); ctx.fillRect(x + 170, 338, 9, 18);
        ctx.fillRect(x + 128, 28, 3, 101);
        roundedRect(x + 106, 126, 50, 26, [25, 25, 3, 3], '#fff3d9', '#b48162');
        roundedRect(x + 282, 292, 42, 50, [2, 2, 12, 12], '#bd855e');
        ctx.strokeStyle = '#658654'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(x + 302, 294); ctx.lineTo(x + 302, 233); ctx.stroke();
        ctx.fillStyle = '#81a76a';
        ctx.beginPath(); ctx.ellipse(x + 285, 254, 12, 25, -0.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x + 318, 247, 12, 25, 0.6, 0, Math.PI * 2); ctx.fill();
      } else if (stage === 2) {
        // Parallel rehabilitation bars and wall ladder.
        roundedRect(x + 35, 329, 204, 17, 8, '#a3b2cb');
        ctx.strokeStyle = '#7c8b9d'; ctx.lineWidth = 7;
        for (const barY of [233, 269]) {
          ctx.beginPath(); ctx.moveTo(x + 47, 329); ctx.lineTo(x + 47, barY);
          ctx.lineTo(x + 226, barY); ctx.lineTo(x + 226, 329); ctx.stroke();
        }
        ctx.strokeStyle = '#ce9676'; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(x + 293, 104); ctx.lineTo(x + 293, 337);
        ctx.moveTo(x + 363, 104); ctx.lineTo(x + 363, 337); ctx.stroke();
        for (let rung = 0; rung < 8; rung++) {
          ctx.beginPath(); ctx.moveTo(x + 293, 118 + rung * 28); ctx.lineTo(x + 363, 118 + rung * 28); ctx.stroke();
        }
      } else {
        // Adapted gym, wide windows, exercise bike and low hand weights.
        roundedRect(x + 28, 105, 203, 172, 4, '#e5f0eb', '#8a9cab');
        ctx.fillStyle = '#b6ced6'; ctx.fillRect(x + 126, 106, 6, 170);
        ctx.strokeStyle = '#747985'; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(x + 313, 309, 27, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 313, 309); ctx.lineTo(x + 340, 262);
        ctx.lineTo(x + 340, 248); ctx.lineTo(x + 361, 248);
        ctx.moveTo(x + 313, 309); ctx.lineTo(x + 288, 260);
        ctx.moveTo(x + 273, 260); ctx.lineTo(x + 303, 260);
        ctx.moveTo(x + 276, 343); ctx.lineTo(x + 354, 343); ctx.stroke();
        roundedRect(x + 43, 325, 153, 20, 10, '#aab2c7');
        for (let weight = 0; weight < 3; weight++) {
          const wx = x + 60 + weight * 45;
          roundedRect(wx, 302, 30, 7, 3, '#737f91');
          roundedRect(wx, 296, 8, 20, 3, '#737f91');
          roundedRect(wx + 22, 296, 8, 20, 3, '#737f91');
        }
      }
    }
  }

  function drawScene() {
    if (recovery) {
      drawRecoveryBackdrop();
    } else {
    const sky = ctx.createLinearGradient(0, 0, 0, ground);
    sky.addColorStop(0, stage === 0 ? '#f8d9a0' : '#b9dfe8');
    sky.addColorStop(1, '#fdf3d9');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1000, 560);
    ctx.fillStyle = '#fff7d7';
    ctx.beginPath();
    ctx.arc(830, 87, 42, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      const x = i * 220 - (distance * 0.08 % 220);
      roundedRect(x, 65 + i % 3 * 22, 86, 24, 12, '#fff9e6');
    }
    if (stage === 0 || stage === 3) {
      for (let i = -1; i < 8; i++) {
        const x = i * 180 - (distance * 0.18 % 180);
        const top = 160 + ((i + 9) % 3) * 28;
        roundedRect(x, top, 150, 240, 4, ['#e7b18a', '#a7c6d5', '#f0ce9c'][(i + 9) % 3]);
        ctx.fillStyle = '#fff1d5';
        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 3; col++) ctx.fillRect(x + 19 + col * 42, top + 23 + row * 46, 24, 30);
        }
      }
    }
    ctx.fillStyle = '#a6c46e';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(i * 240 - (distance * 0.12 % 240), 365, 170, 70, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = stage === 2 ? '#e9917c' : '#c5d98c';
    ctx.fillRect(0, 370, 1000, 60);
    if (stage === 2) {
      ctx.strokeStyle = '#fff0d3';
      ctx.lineWidth = 3;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(0, 380 + i * 18); ctx.lineTo(1000, 380 + i * 18); ctx.stroke();
      }
      ctx.strokeStyle = '#779395';
      ctx.strokeRect(480 - distance * 0.2 % 250, 230, 280, 140);
      for (let i = 0; i < 8; i++) {
        const x = 480 - distance * 0.2 % 250 + i * 40;
        ctx.beginPath(); ctx.moveTo(x, 230); ctx.lineTo(x, 370); ctx.stroke();
      }
    } else {
      for (let i = -1; i < 5; i++) {
        const x = i * 350 - (distance * 0.35 % 350);
        tree(x + 70, 399, stage === 1 ? 1.1 : 0.85);
        bench(x + 195);
      }
    }
    }
    ctx.fillStyle = '#fff0ca';
    ctx.fillRect(0, ground, 1000, 18);
    ctx.fillStyle = recovery ? '#d58077' : '#91b96a';
    ctx.fillRect(0, ground + 18, 1000, 112);
    ctx.fillStyle = recovery ? '#bd6e69' : '#6b9852';
    for (let i = 0; i < 30; i++) ctx.fillRect(i * 48 - (distance % 48), ground + 46 + i % 3 * 22, 15, 5);
    ctx.strokeStyle = '#33392b';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, ground); ctx.lineTo(1000, ground); ctx.stroke();
    for (const obstacle of obstacles) {
      const x = obstacle.x - distance;
      if (x < -80 || x > 1080) continue;
      if (obstacle.block) {
        roundedRect(x, ground - obstacle.height, obstacle.width, obstacle.height, [10, 10, 0, 0], '#d97970', '#302821');
        roundedRect(x + 2, ground - obstacle.height + 2, obstacle.width - 4, 9, [8, 8, 0, 0], '#fff0dd');
        continue;
      }
      const count = obstacle.width > 32 ? 2 : 1;
      const spikeWidth = obstacle.width / count;
      for (let i = 0; i < count; i++) {
        ctx.beginPath();
        ctx.moveTo(x + i * spikeWidth, ground);
        ctx.lineTo(x + i * spikeWidth + spikeWidth / 2, ground - obstacle.height);
        ctx.lineTo(x + i * spikeWidth + spikeWidth, ground);
        ctx.closePath();
        ctx.fillStyle = '#ee7969'; ctx.fill();
        ctx.strokeStyle = '#302821'; ctx.lineWidth = 3; ctx.stroke();
      }
    }
    if (finish - distance < 1000) {
      const x = playerX + finish - distance;
      ctx.fillStyle = '#403a31'; ctx.fillRect(x, ground - 145, 6, 145);
      roundedRect(x + 6, ground - 145, 70, 45, 3, '#f9d164', '#403a31');
    }
    drawPlayer();
  }

  function drawPlayer() {
    ctx.fillStyle = '#26351b28';
    ctx.beginPath(); ctx.ellipse(playerX, ground - 2, 27 - (ground - radius - y) * 0.04, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(playerX, y);
    ctx.rotate(velocity === 0 ? Math.sin(distance * 0.04) * 0.06 : -0.18);
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.bezierCurveTo(-34, -26, 7, -35, 26, -18);
    ctx.bezierCurveTo(42, -1, 20, 19, 4, 13);
    ctx.bezierCurveTo(-8, 37, -32, 22, -22, 10);
    ctx.closePath();
    ctx.fillStyle = recovery ? '#e88d86' : '#f17f6e'; ctx.fill();
    ctx.lineWidth = 7; ctx.strokeStyle = '#fff4dd'; ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = '#342b25'; ctx.stroke();
    if (recovery) {
      ctx.save();
      ctx.rotate(-0.35);
      roundedRect(-17, 3, 30, 10, 3, '#fff2d9', '#a75b51');
      ctx.fillStyle = '#c5786a';
      ctx.fillRect(-3, 5, 3, 6);
      ctx.restore();
    }
    roundedRect(9, -14, 5, 12, 2, '#342b25');
    roundedRect(19, -16, 5, 12, 2, '#342b25');
    ctx.restore();
  }

  function loop(time) {
    if (state !== 'running') return;
    // Small fixed substeps keep collisions stable after slow or interrupted frames.
    let remaining = previousTime ? Math.min((time - previousTime) / 1000, 0.1) : 0;
    previousTime = time;
    while (remaining > 0 && state === 'running') {
      const dt = Math.min(remaining, 1 / 120);
      step(dt);
      remaining -= dt;
    }
    drawScene();
    if (state === 'running') frameId = requestAnimationFrame(loop);
  }

  action.addEventListener('click', start);
  pauseButton.addEventListener('click', pause);
  jumpButton.addEventListener('pointerdown', event => { event.preventDefault(); jump(); });
  canvas.addEventListener('pointerdown', event => { event.preventDefault(); canvas.focus(); jump(); });
  document.addEventListener('keydown', event => {
    if (event.code === 'Space' || event.code === 'ArrowUp') {
      if (event.target.closest('button, a')) return;
      event.preventDefault();
      if (!event.repeat) jump();
    }
    if (event.code === 'KeyP' || event.code === 'Escape') {
      if (state === 'running') pause();
      else if (state === 'paused') start();
    }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
  updateStats();
  drawScene();
})();
