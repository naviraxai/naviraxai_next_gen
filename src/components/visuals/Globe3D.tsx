'use client';

import { useEffect, useRef } from 'react';

interface Props {
  className?: string;
}

type V3 = [number, number, number];

/**
 * Dependency-free 3D globe: points on a Fibonacci sphere, projected with
 * perspective, rotating continuously. Arcs connect random nodes and carry
 * travelling light pulses ("data in motion"). Responds to pointer movement on
 * desktop and device tilt on mobile. Pauses off-screen; static for reduced motion.
 */
export function Globe3D({ className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.matchMedia('(max-width: 640px)').matches;
    const N = small ? 260 : 520;
    const ARCS = small ? 10 : 18;

    // Fibonacci sphere
    const pts: V3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = golden * i;
      pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
    }

    // Great-circle arcs between random node pairs, lifted off the surface
    const slerp = (a: V3, b: V3, t: number): V3 => {
      const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
      const om = Math.acos(dot);
      if (om < 1e-4) return a;
      const s = Math.sin(om);
      const k1 = Math.sin((1 - t) * om) / s;
      const k2 = Math.sin(t * om) / s;
      const lift = 1 + Math.sin(Math.PI * t) * 0.22;
      return [(a[0] * k1 + b[0] * k2) * lift, (a[1] * k1 + b[1] * k2) * lift, (a[2] * k1 + b[2] * k2) * lift];
    };
    const makeArc = () => {
      const a = pts[(Math.random() * N) | 0];
      let b = pts[(Math.random() * N) | 0];
      for (let k = 0; k < 10 && a[0] * b[0] + a[1] * b[1] + a[2] * b[2] > 0.6; k++) b = pts[(Math.random() * N) | 0];
      const seg = 28;
      return { path: Array.from({ length: seg + 1 }, (_, i) => slerp(a, b, i / seg)), t: Math.random(), speed: 0.004 + Math.random() * 0.006 };
    };
    const arcs = Array.from({ length: ARCS }, makeArc);

    let w = 0, h = 0, R = 0, cx = 0, cy = 0, raf = 0, running = false;
    let rotY = 0.6, rotX = -0.35;
    let targetTiltX = 0, targetTiltY = 0, tiltX = 0, tiltY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.min(w, h) * 0.42; cx = w / 2; cy = h / 2;
    };

    const project = (p: V3) => {
      const ay = rotY + tiltY, ax = rotX + tiltX;
      const cosY = Math.cos(ay), sinY = Math.sin(ay), cosX = Math.cos(ax), sinX = Math.sin(ax);
      const x1 = p[0] * cosY - p[2] * sinY;
      const z1 = p[0] * sinY + p[2] * cosY;
      const y2 = p[1] * cosX - z1 * sinX;
      const z2 = p[1] * sinX + z1 * cosX;
      const persp = 2.6 / (2.6 - z2); // camera distance
      return { x: cx + x1 * R * persp, y: cy + y2 * R * persp, z: z2, s: persp };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // atmosphere glow
      const g = ctx.createRadialGradient(cx, cy, R * 0.6, cx, cy, R * 1.35);
      g.addColorStop(0, 'rgba(47,123,255,0.10)');
      g.addColorStop(0.6, 'rgba(34,211,238,0.05)');
      g.addColorStop(1, 'rgba(5,10,24,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2); ctx.fill();

      // rim
      ctx.strokeStyle = 'rgba(130,170,255,0.18)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R * 1.0, 0, Math.PI * 2); ctx.stroke();

      // points (back first)
      for (const p of pts) {
        const q = project(p);
        const front = (q.z + 1) / 2; // 0 back .. 1 front
        const a = 0.12 + front * 0.75;
        const size = (0.5 + front * 1.3) * q.s;
        ctx.fillStyle = front > 0.5 ? `rgba(90,200,255,${a})` : `rgba(80,120,255,${a * 0.7})`;
        ctx.fillRect(q.x - size / 2, q.y - size / 2, size, size);
      }

      // arcs + pulses
      for (const arc of arcs) {
        const proj = arc.path.map(project);
        ctx.lineWidth = 1;
        for (let i = 0; i < proj.length - 1; i++) {
          const a = proj[i], b = proj[i + 1];
          const front = ((a.z + b.z) / 2 + 1) / 2;
          ctx.strokeStyle = `rgba(34,211,238,${0.05 + front * 0.3})`;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
        const idx = Math.min(proj.length - 1, Math.floor(arc.t * (proj.length - 1)));
        const hp = proj[idx];
        const front = (hp.z + 1) / 2;
        const grad = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, 7 * hp.s);
        grad.addColorStop(0, `rgba(255,255,255,${0.4 + front * 0.6})`);
        grad.addColorStop(0.4, `rgba(34,211,238,${0.3 + front * 0.5})`);
        grad.addColorStop(1, 'rgba(34,211,238,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(hp.x, hp.y, 7 * hp.s, 0, Math.PI * 2); ctx.fill();
      }
    };

    const step = () => {
      rotY += 0.0028;
      tiltX += (targetTiltX - tiltX) * 0.05;
      tiltY += (targetTiltY - tiltY) * 0.05;
      for (let i = 0; i < arcs.length; i++) {
        arcs[i].t += arcs[i].speed;
        if (arcs[i].t >= 1) arcs[i] = { ...makeArc(), t: 0 };
      }
      draw();
      raf = requestAnimationFrame(step);
    };
    const start = () => { if (running || reduce) return; running = true; raf = requestAnimationFrame(step); };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetTiltY = (e.clientX / window.innerWidth - 0.5) * 0.8;
      targetTiltX = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      targetTiltY = Math.max(-1, Math.min(1, e.gamma / 45)) * 0.5;
      targetTiltX = Math.max(-1, Math.min(1, (e.beta - 45) / 45)) * 0.3;
    };
    const onResize = () => { resize(); draw(); };
    const onVis = () => (document.hidden ? stop() : start());

    resize();
    draw();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
    io.observe(canvas);
    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('deviceorientation', onOrient, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      stop(); io.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onOrient);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className={`globe3d ${className}`} aria-hidden="true" />;
}
