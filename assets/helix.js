const stage = document.querySelector('.hero-art');
const molecule = stage.querySelector('.hero-molecule');
const canvas = molecule.querySelector('canvas');
const context = canvas.getContext('2d');
const allowTilt = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');

if (context) {
  const strandColors = ['222, 177, 255', '198, 248, 166'];
  const fullTurn = 2 * Math.PI;
  const samples = 96;
  let width = 0;
  let height = 0;
  let angle = 0.35;
  let targetAngle = angle;
  let frame = 0;

  function project(t, strand, radius, length) {
    const phase = t * fullTurn * 2.2 + angle + strand * Math.PI;
    const depth = Math.sin(phase);
    const scale = 1 / (1 - depth * 0.17);
    const along = (t - 0.5) * length;
    return {
      x: width * 0.51 + (Math.cos(phase) * radius - along * 0.21) * scale,
      y: height * 0.5 + along * scale,
      depth,
      scale
    };
  }

  function render() {
    if (!width || !height) return;
    context.clearRect(0, 0, width, height);

    const radius = Math.min(width * 0.27, height * 0.13);
    const length = height * 0.77;
    const elements = [];

    for (let strand = 0; strand < 2; strand++) {
      const color = strandColors[strand];
      let previous = project(0, strand, radius, length);
      for (let i = 1; i <= samples; i++) {
        const point = project(i / samples, strand, radius, length);
        elements.push({ start: previous, end: point, depth: (previous.depth + point.depth) / 2, color, rail: true });
        previous = point;
      }
    }

    for (let i = 0; i <= 24; i++) {
      const t = (i + 0.25) / 24.5;
      const start = project(t, 0, radius, length);
      const end = project(t, 1, radius, length);
      elements.push({ start, end, depth: -0.08, color: '234, 215, 255', rail: false });
      elements.push({ start, depth: start.depth, color: strandColors[0] });
      elements.push({ start: end, depth: end.depth, color: strandColors[1] });
    }

    elements.sort((first, second) => first.depth - second.depth);
    context.lineCap = 'round';
    for (const { start, end, depth, color, rail } of elements) {
      const exposure = (depth + 1) / 2;
      context.beginPath();
      if (end) {
        context.lineWidth = rail ? 1.2 + 1.45 * exposure : 0.8;
        context.strokeStyle = `rgba(${color}, ${rail ? 0.36 + exposure * 0.6 : 0.47})`;
        context.moveTo(start.x, start.y);
        context.lineTo(end.x, end.y);
        context.stroke();
      } else {
        const size = Math.max(1.8, width * 0.018) * start.scale;
        const glow = context.createRadialGradient(start.x, start.y, 0, start.x, start.y, size * 2.7);
        glow.addColorStop(0, `rgba(255, 250, 255, ${0.55 + exposure * 0.45})`);
        glow.addColorStop(0.29, `rgba(${color}, ${0.5 + exposure * 0.46})`);
        glow.addColorStop(0.57, `rgba(${color}, ${0.11 + exposure * 0.18})`);
        glow.addColorStop(1, `rgba(${color}, 0)`);
        context.fillStyle = glow;
        context.arc(start.x, start.y, size * 2.7, 0, fullTurn);
        context.fill();
      }
    }
  }

  function animate() {
    frame = 0;
    angle += (targetAngle - angle) * 0.2;
    if (Math.abs(targetAngle - angle) < 0.005) angle = targetAngle;
    render();
    if (angle !== targetAngle) frame = requestAnimationFrame(animate);
  }

  function reset() {
    stage.style.removeProperty('--portrait-x');
    stage.style.removeProperty('--portrait-y');
    targetAngle = 0.35;
    if (allowTilt.matches) {
      if (!frame) frame = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
      angle = targetAngle;
      render();
    }
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    render();
    molecule.classList.add('is-rendered');
  }

  stage.addEventListener('pointermove', event => {
    if (!allowTilt.matches || event.pointerType !== 'mouse') return;
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    stage.style.setProperty('--portrait-x', `${-y * 8}deg`);
    stage.style.setProperty('--portrait-y', `${x * 10}deg`);
    targetAngle = 0.35 + x * 2.3;
    if (!frame) frame = requestAnimationFrame(animate);
  });
  stage.addEventListener('pointerleave', reset);
  allowTilt.addEventListener('change', reset);
  new ResizeObserver(resize).observe(molecule);
  resize();
}
