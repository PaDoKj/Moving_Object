const stage = document.getElementById('stage');
const w = stage.clientWidth;
const h = stage.clientHeight;

// Soft, calming color palette
const colors = [
  '#d4a5ff', '#a8e6cf', '#ffd3b6', '#ffaaa5', '#b5ead7',
  '#c7ceea', '#fbb4ae', '#b3e5fc', '#e1bee7', '#c8e6c9',
  '#fff9c4', '#ffccbc', '#f8bbd0', '#d1c4e9', '#b2dfdb'
];

const randomColor = () => colors[Math.floor(Math.random() * colors.length)];
const rand = (min, max) => Math.random() * (max - min) + min;

// ========== FLOATING CIRCLES WITH SPIRAL MOTION ==========
for(let i = 0; i < 4; i++){
  const circle = document.createElement('div');
  circle.className = 'anim-elem circle';
  const size = rand(40, 80);
  const x = rand(0, w - size);
  const y = rand(0, h - size);
  
  circle.style.width = circle.style.height = size + 'px';
  circle.style.left = x + 'px';
  circle.style.top = y + 'px';
  circle.style.background = randomColor();
  stage.appendChild(circle);

  // Spiral + rotation + float
  anime.timeline({ loop: true })
    .add({
      targets: circle,
      left: [x, x + Math.cos(i) * 120, x - Math.sin(i) * 120, x],
      top: [y, y - 80, y + 80, y],
      rotate: [0, 360],
      duration: 8000 + i * 1000,
      easing: 'easeInOutSine'
    });
}

// ========== PULSING BLOBS WITH COLOR SHIFT ==========
for(let i = 0; i < 5; i++){
  const blob = document.createElement('div');
  blob.className = 'anim-elem blob';
  const size = rand(60, 110);
  
  blob.style.width = blob.style.height = size + 'px';
  blob.style.left = rand(0, w - size) + 'px';
  blob.style.top = rand(0, h - size) + 'px';
  blob.style.background = randomColor();
  stage.appendChild(blob);

  // Pulse scale + hue rotation + position drift
  anime.timeline({ loop: true })
    .add({
      targets: blob,
      scale: [1, 1.3, 0.9, 1.15, 1],
      duration: 5000 + Math.random() * 3000,
      easing: 'easeInOutQuad'
    })
    .add({
      targets: blob,
      left: parseFloat(blob.style.left) + rand(-100, 100),
      top: parseFloat(blob.style.top) + rand(-80, 80),
      duration: 6000,
      easing: 'easeInOutSine'
    }, 0);

  // Separate hue rotation
  anime.timeline({ loop: true })
    .add({
      targets: blob,
      filter: 'hue-rotate(0deg)',
      duration: 12000,
      easing: 'linear'
    },
    () => {
      blob.style.filter = 'hue-rotate(360deg)';
      return 12000;
    });
}

// ========== BOUNCING SQUARES WITH SKEW ==========
for(let i = 0; i < 3; i++){
  const square = document.createElement('div');
  square.className = 'anim-elem square';
  const size = rand(30, 60);
  const startX = rand(0, w - size);
  const startY = rand(0, h - size);
  
  square.style.width = square.style.height = size + 'px';
  square.style.left = startX + 'px';
  square.style.top = startY + 'px';
  square.style.background = randomColor();
  stage.appendChild(square);

  // Bouncy arc path + rotation + skew
  anime.timeline({ loop: true })
    .add({
      targets: square,
      left: [startX, startX + rand(-150, 150), startX],
      top: [startY, startY - 180, startY],
      rotate: [0, 180, 360],
      skewX: [0, 15, -15, 0],
      duration: 4000 + Math.random() * 2000,
      easing: 'easeInOutQuad'
    });
}

// ========== WANDERING LINES (STRETCHED RECTANGLES) ==========
for(let i = 0; i < 4; i++){
  const line = document.createElement('div');
  line.className = 'anim-elem line';
  const w_line = rand(80, 200);
  const h_line = rand(4, 12);
  
  line.style.width = w_line + 'px';
  line.style.height = h_line + 'px';
  line.style.left = rand(0, w - w_line) + 'px';
  line.style.top = rand(0, h - h_line) + 'px';
  line.style.background = randomColor();
  stage.appendChild(line);

  // Rotate + snake motion + opacity pulse
  anime.timeline({ loop: true })
    .add({
      targets: line,
      rotate: [0, 360],
      left: parseFloat(line.style.left) + rand(-120, 120),
      top: parseFloat(line.style.top) + rand(-100, 100),
      opacity: [0.4, 0.9, 0.4],
      duration: 7000 + Math.random() * 3000,
      easing: 'easeInOutSine'
    });
}

// ========== MORPHING SHAPES (SCALE + ROTATION COMBOS) ==========
for(let i = 0; i < 6; i++){
  const morph = document.createElement('div');
  morph.className = 'anim-elem circle';
  const size = rand(35, 70);
  
  morph.style.width = size + 'px';
  morph.style.height = size + 'px';
  morph.style.left = rand(0, w - size) + 'px';
  morph.style.top = rand(0, h - size) + 'px';
  morph.style.background = randomColor();
  morph.style.borderRadius = Math.random() > 0.5 ? '50%' : '30%';
  stage.appendChild(morph);

  // Scale ping-pong + rotate + wander
  anime.timeline({ loop: true })
    .add({
      targets: morph,
      scale: [0.5, 1.5, 1, 0.8, 1],
      left: parseFloat(morph.style.left) + rand(-110, 110),
      top: parseFloat(morph.style.top) + rand(-90, 90),
      rotate: [0, 720, 0],
      duration: 5500 + Math.random() * 2500,
      easing: 'easeInOutCubic'
    });
}

// ========== PENDULUM SWINGING ELEMENTS ==========
for(let i = 0; i < 3; i++){
  const pendulum = document.createElement('div');
  pendulum.className = 'anim-elem square';
  const size = rand(40, 75);
  const pivotX = w / 2;
  const pivotY = 50;
  
  pendulum.style.width = size + 'px';
  pendulum.style.height = size + 'px';
  pendulum.style.left = pivotX + 'px';
  pendulum.style.top = pivotY + 'px';
  pendulum.style.background = randomColor();
  pendulum.style.transformOrigin = 'center bottom';
  stage.appendChild(pendulum);

  // Swing left-right with scale pulse
  anime.timeline({ loop: true })
    .add({
      targets: pendulum,
      rotate: [0, 35, -35, 0],
      scale: [1, 1.1, 0.95, 1],
      duration: 3000 + Math.random() * 2000,
      easing: 'easeInOutSine'
    });
}

// ========== ORBITING PARTICLES ==========
for(let i = 0; i < 8; i++){
  const particle = document.createElement('div');
  particle.className = 'anim-elem circle';
  const size = rand(8, 20);
  const centerX = w / 2;
  const centerY = h / 2;
  const radius = rand(80, 200);
  const angle = (360 / 8) * i;
  
  const startX = centerX + radius * Math.cos((angle * Math.PI) / 180);
  const startY = centerY + radius * Math.sin((angle * Math.PI) / 180);
  
  particle.style.width = size + 'px';
  particle.style.height = size + 'px';
  particle.style.left = startX + 'px';
  particle.style.top = startY + 'px';
  particle.style.background = randomColor();
  stage.appendChild(particle);

  // Orbit + expand/contract radius
  anime.timeline({ loop: true })
    .add({
      targets: particle,
      left: (el) => {
        const orbitAnim = anime.get(el).animations[0];
        const progress = orbitAnim ? orbitAnim.progress : 0;
        const angle = (progress * 360 * (Math.PI / 180)) + (angle * Math.PI / 180);
        const r = radius + Math.sin(progress * Math.PI * 2) * 50;
        return centerX + r * Math.cos(angle);
      },
      top: (el) => {
        const orbitAnim = anime.get(el).animations[0];
        const progress = orbitAnim ? orbitAnim.progress : 0;
        const angle = (progress * 360 * (Math.PI / 180)) + (angle * Math.PI / 180);
        const r = radius + Math.sin(progress * Math.PI * 2) * 50;
        return centerY + r * Math.sin(angle);
      },
      duration: 8000,
      easing: 'linear'
    });
}

// ========== CHAOTIC ZIGZAG PATHS ==========
for(let i = 0; i < 3; i++){
  const zigzag = document.createElement('div');
  zigzag.className = 'anim-elem blob';
  const size = rand(50, 90);
  
  zigzag.style.width = size + 'px';
  zigzag.style.height = size + 'px';
  zigzag.style.left = rand(0, w - size) + 'px';
  zigzag.style.top = rand(h / 3, (2 * h) / 3) + 'px';
  zigzag.style.background = randomColor();
  stage.appendChild(zigzag);

  // Jittery left-right with upward drift + spin
  const startLeft = parseFloat(zigzag.style.left);
  const startTop = parseFloat(zigzag.style.top);
  
  anime.timeline({ loop: true })
    .add({
      targets: zigzag,
      left: [startLeft, startLeft + 80, startLeft - 80, startLeft + 60, startLeft - 60, startLeft],
      top: [startTop, startTop - 150, startTop - 150, startTop, startTop, startTop],
      rotate: [0, 720, 0],
      duration: 6000 + Math.random() * 2000,
      easing: 'easeInOutQuad'
    });
}

// ========== SLOW-BREATHING LARGE ELEMENT ==========
const breath = document.createElement('div');
breath.className = 'anim-elem circle';
breath.style.width = '200px';
breath.style.height = '200px';
breath.style.left = (w / 2 - 100) + 'px';
breath.style.top = (h / 2 - 100) + 'px';
breath.style.background = randomColor();
breath.style.opacity = '0.3';
stage.appendChild(breath);

anime.timeline({ loop: true })
  .add({
    targets: breath,
    scale: [1, 1.4, 1],
    opacity: [0.2, 0.5, 0.2],
    duration: 10000,
    easing: 'easeInOutSine'
  });

// ========== GLITCHY POSITION JITTER ==========
for(let i = 0; i < 5; i++){
  const glitch = document.createElement('div');
  glitch.className = 'anim-elem square';
  const size = rand(25, 45);
  const baseX = rand(0, w - size);
  const baseY = rand(0, h - size);
  
  glitch.style.width = size + 'px';
  glitch.style.height = size + 'px';
  glitch.style.left = baseX + 'px';
  glitch.style.top = baseY + 'px';
  glitch.style.background = randomColor();
  stage.appendChild(glitch);

  // Micro-jittery position with occasional big jumps
  anime.timeline({ loop: true })
    .add({
      targets: glitch,
      left: [baseX, baseX + rand(-8, 8), baseX + rand(-4, 4), baseX + 100, baseX],
      top: [baseY, baseY + rand(-8, 8), baseY + rand(-4, 4), baseY - 80, baseY],
      duration: 3000 + Math.random() * 2000,
      easing: 'easeInOutQuad'
    });
}

console.log('All animations loaded. Low cortisol vibes activated. 🧘');
