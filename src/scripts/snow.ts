/** 화면 가장자리에만 내리는 은은한 눈. '동작 줄이기' 설정 시 꺼집니다. */
type Flake = { side: 0 | 1; offset: number; y: number; r: number; speed: number; phase: number; alpha: number };

export function initSnow() {
  const canvas = document.getElementById('snow') as HTMLCanvasElement;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let width = 0;
  let height = 0;
  let band = 0;
  let flakes: Flake[] = [];
  let frame = 0;
  let previous = 0;

  const make = (i: number, y = Math.random() * height): Flake => ({
    side: (i % 2) as 0 | 1,
    offset: Math.random() ** 1.6, // 가장자리에 더 많이
    y,
    r: 0.9 + Math.random() * 1.7,
    speed: 10 + Math.random() * 18, // px/초
    phase: Math.random() * Math.PI * 2,
    alpha: 0.2 + Math.random() * 0.3,
  });

  const resize = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const nextWidth = canvas.clientWidth;
    const changed = nextWidth !== width;
    width = nextWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const mobile = width < 768;
    band = mobile ? Math.max(width * 0.08, 24) : Math.min(width * 0.13, 200);
    // 모바일 주소창 때문에 높이만 바뀔 때는 눈송이를 다시 만들지 않음
    if (changed) flakes = Array.from({ length: mobile ? 18 : 40 }, (_, i) => make(i));
  };

  const draw = (time: number) => {
    const dt = Math.min((time - previous) / 1000 || 0, 0.05);
    previous = time;
    ctx.clearRect(0, 0, width, height);
    flakes.forEach((f, i) => {
      f.y += f.speed * dt;
      if (f.y > height + 5) flakes[i] = f = make(i, -5);
      const sway = Math.sin(time / 2200 + f.phase) * 7;
      const inset = f.offset * band;
      const x = (f.side === 0 ? inset : width - inset) + sway;
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(116, 155, 206, ${f.alpha})`;
      ctx.fill();
    });
    frame = requestAnimationFrame(draw);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    ctx.clearRect(0, 0, width, height);
  };
  const start = () => {
    if (frame || reduced.matches || document.hidden) return;
    previous = performance.now();
    frame = requestAnimationFrame(draw);
  };

  resize();
  start();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduced.addEventListener('change', () => (reduced.matches ? stop() : start()));
}
