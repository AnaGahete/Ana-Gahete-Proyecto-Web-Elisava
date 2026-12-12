(() => {
  const grid=72;
  const style=getComputedStyle(document.documentElement);
  const red=style.getPropertyValue('--acento').trim();
  const yellow=style.getPropertyValue('--secundario').trim();
  const black=style.getPropertyValue('--texto').trim();
  function makeShape(draw) {
    const mask = document.createElement('canvas');
    mask.width = grid;
    mask.height = grid;
    const pen = mask.getContext('2d');
    pen.fillStyle = '#000';
    pen.strokeStyle = '#000';
    pen.lineCap = 'square';
    pen.lineJoin = 'miter';
    draw(pen);
    const data = pen.getImageData(0, 0, grid, grid).data;
    const points = [];
    for (let y = 0; y < grid; y++) {
      for (let x = 0; x < grid; x++) {
        if (data[(y * grid + x) * 4 + 3] > 128) {
          let edges = 0;
          if (x === 0 || data[(y * grid + x - 1) * 4 + 3] <= 128) edges |= 1;
          if (x === grid - 1 || data[(y * grid + x + 1) * 4 + 3] <= 128) edges |= 2;
          if (y === 0 || data[((y - 1) * grid + x) * 4 + 3] <= 128) edges |= 4;
          if (y === grid - 1 || data[((y + 1) * grid + x) * 4 + 3] <= 128) edges |= 8;
          points.push({ x, y, edges });
        }
      }
    }
    // Repeatable shuffling distributes blocks across the whole silhouette.
    let seed = 41;
    for (let index = points.length - 1; index > 0; index--) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const target = seed % (index + 1);
      [points[index], points[target]] = [points[target], points[index]];
    }
    return points;
  }

  const shapes = [
    {
      name: 'Muleta', color: red, depth: 3,
      points: makeShape(p => {
        p.save();
        p.translate(36, 36);
        p.rotate(0.06);
        // Open forearm cuff and angled support, matching the reference.
        p.lineWidth = 4;
        p.beginPath();
        p.moveTo(2, -32);
        p.lineTo(7, -30);
        p.lineTo(10, -26);
        p.lineTo(6, -17);
        p.lineTo(3, -9);
        p.lineTo(3, -2);
        p.stroke();
        p.fillRect(-10, -13, 14, 4);
        p.fillRect(-12, -15, 3, 7);
        p.fillRect(0, -6, 5, 6);
        // The metal shaft is narrower than the molded upper support.
        p.lineWidth = 2;
        p.beginPath();
        p.moveTo(2, 0);
        p.lineTo(0, 29);
        p.stroke();
        p.fillRect(-2, 17, 4, 2);
        p.fillRect(-3, 28, 7, 5);
        p.restore();
      })
    },
    {
      name: 'Fèrula de genoll', color: black, depth: 6,
      points: makeShape(p => {
        p.save();
        p.translate(36, 36);
        p.rotate(-0.13);
        // Four separate fastening straps around the thigh and shin.
        p.fillRect(-13, -31, 28, 10);
        p.fillRect(-14, -17, 29, 10);
        p.fillRect(-13, 9, 28, 10);
        p.fillRect(-11, 25, 26, 10);
        p.fillRect(-15, -28, 4, 18);
        p.fillRect(-14, 12, 4, 18);
        // Long lateral stays and the articulated circular knee hinge.
        p.fillRect(7, -30, 5, 24);
        p.fillRect(7, 6, 5, 28);
        p.fillRect(-11, -9, 4, 19);
        p.beginPath(); p.arc(9, 0, 8, 0, Math.PI * 2); p.fill();
        p.beginPath(); p.arc(10, -9, 3, 0, Math.PI * 2); p.fill();
        p.globalCompositeOperation = 'destination-out';
        // Buckle openings and the center of the joint remain transparent.
        for (const strapY of [-29, -15, 11, 27]) {
          p.fillRect(-7, strapY, 7, 5);
          p.fillRect(3, strapY, 2, 5);
        }
        p.beginPath(); p.arc(9, 0, 3.5, 0, Math.PI * 2); p.fill();
        p.restore();
      })
    },
    {
      name: 'Llit d’hospital', color: red, depth: 5,
      points: makeShape(p => {
        p.fillRect(6, 22, 4, 32);
        p.fillRect(10, 35, 49, 12);
        p.fillRect(58, 31, 5, 23);
        p.fillRect(10, 48, 50, 4);
        p.fillRect(14, 50, 4, 10);
        p.fillRect(51, 50, 4, 10);
        p.beginPath(); p.arc(16, 61, 4, 0, Math.PI * 2); p.fill();
        p.beginPath(); p.arc(53, 61, 4, 0, Math.PI * 2); p.fill();
        p.save(); p.translate(12, 31); p.rotate(-0.48); p.fillRect(0, -6, 21, 7); p.restore();
        p.fillRect(5, 16, 6, 8);
        p.fillRect(31, 29, 22, 5);
        p.fillRect(65, 8, 2, 37);
        p.fillRect(60, 7, 8, 2);
        p.fillRect(59, 11, 5, 9);
      })
    },
    {
      name: 'Rellotge de sorra', color: yellow, depth: 6,
      points: makeShape(p => {
        p.fillRect(17, 7, 38, 6);
        p.fillRect(17, 59, 38, 6);
        p.lineWidth = 4;
        p.beginPath();
        p.moveTo(22, 14); p.lineTo(22, 20); p.lineTo(33, 35);
        p.lineTo(33, 38); p.lineTo(22, 52); p.lineTo(22, 58);
        p.moveTo(50, 14); p.lineTo(50, 20); p.lineTo(39, 35);
        p.lineTo(39, 38); p.lineTo(50, 52); p.lineTo(50, 58);
        p.stroke();
        p.beginPath(); p.moveTo(26, 22); p.lineTo(46, 22); p.lineTo(36, 34); p.closePath(); p.fill();
        p.fillRect(35, 35, 2, 9);
        p.beginPath(); p.moveTo(25, 55); p.lineTo(36, 44); p.lineTo(47, 55); p.closePath(); p.fill();
      })
    }
  ];


  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const views=[...document.querySelectorAll('canvas.objecte')].map(canvas=>{
    const shape=shapes[Number(canvas.dataset.object)];
    const surface=[];
    for(const p of shape.points) {
      surface.push({...p,z:-shape.depth/2},{...p,z:shape.depth/2});
      if(p.edges) for(let z=-shape.depth/2+1;z<shape.depth/2;z++) surface.push({...p,z});
    }
    return {canvas,pen:canvas.getContext('2d'),surface};
  });
  let elapsed=0,previous=0,frame,lastPaint=0;
  function render() {
    const yaw=0,cy=1,sy=0;
    for(const {canvas,pen,surface} of views) {
      const scale=canvas.height*.78/64;
      pen.clearRect(0,0,canvas.width,canvas.height);
      const foot = Math.max(...surface.map(point => point.y));
      const ground = canvas.height*.49+(foot-grid/2)*scale+9;
      const shadowCells = new Set();
      for(const point of surface) {
        const x=canvas.width/2+(point.x-grid/2)*scale*.86;
        const y=ground+point.z*scale*.13+(foot-point.y)*.55;
        shadowCells.add(`${Math.round(x/6)},${Math.round(y/4)}`);
      }
      pen.fillStyle='rgba(17,17,17,.13)';
      for(const key of shadowCells) {
        const [x,y]=key.split(',').map(Number);
        pen.fillRect(x*6,y*4,6,4);
      }
      pen.fillStyle='rgba(17,17,17,.09)';
      pen.beginPath();pen.ellipse(canvas.width/2,ground,canvas.width*.13,5,0,0,Math.PI*2);pen.fill();
      const cell=9;
      const cells=new Map();
      for(const p of surface) {
        const x=(p.x-grid/2)*cy+p.z*sy;
        const z=-(p.x-grid/2)*sy+p.z*cy;
        const y=(p.y-grid/2)*.995-z*.10;
        const perspective=220/(220+z);
        const column=Math.round((canvas.width/2+x*scale*perspective)/cell);
        const row=Math.round((canvas.height*.49+y*scale*perspective)/cell);
        const key=row*Math.ceil(canvas.width/cell)+column;
        const existing=cells.get(key);
        if(!existing || z<existing.z) cells.set(key,{column,row,z});
      }
      pen.fillStyle=black;
      for(const {column,row} of cells.values()) {
        const hash=Math.abs(Math.sin(column*127.1+row*311.7)*43758.5453)%1;
        // Fixed negative spaces and a single ink colour match Ana's portrait.
        if(hash<.15) continue;
        const phase=elapsed*.0012+column*.71+row*.37;
        const loose=!reduced.matches && hash>.89;
        const dx=loose?Math.sin(phase)*4:0;
        const dy=loose?Math.cos(phase*.8)*3:0;
        pen.fillRect(column*cell+dx,row*cell+dy,cell,cell);
        if(!reduced.matches && hash>.985) {
          pen.globalAlpha=.25+.15*Math.sin(phase);
          pen.fillRect(column*cell+Math.sin(phase*.6)*17,row*cell+Math.cos(phase*.7)*13,cell*.55,cell*.55);
          pen.globalAlpha=1;
        }
      }
      canvas.dataset.angle=String(Math.round(yaw*180/Math.PI)%360);
    }
  }
  function loop(now) {
    if(previous) elapsed+=Math.min(now-previous,80);
    previous=now;
    if(now-lastPaint>=40) {render();lastPaint=now;}
    if(!document.hidden&&!reduced.matches) frame=requestAnimationFrame(loop);
  }
  function sync() {cancelAnimationFrame(frame);previous=0;render();if(!document.hidden&&!reduced.matches) frame=requestAnimationFrame(loop);}
  document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);sync();
})();
