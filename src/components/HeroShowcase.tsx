import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Pause, Play, Sparkles, Box } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useTrack } from '../context/TrackContext';

interface AiFigure {
  id: string;
  title: string;
  subtitle: string;
  formula: string;
  tag: string;
}

const aiFigures: AiFigure[] = [
  {
    id: 'gradient-descent',
    title: 'Descente de gradient',
    subtitle: 'Optimisation sur surface de coût',
    formula: 'θ ← θ − α·∇J(θ)',
    tag: '01 / 05',
  },
  {
    id: 'sigmoid',
    title: 'Fonction Sigmoïde',
    subtitle: 'Passage des logits aux probabilités',
    formula: 'σ(z) = 1 / (1 + e⁻ᶻ)',
    tag: '02 / 05',
  },
  {
    id: 'relu-gelu',
    title: 'ReLU vs GELU',
    subtitle: 'Fonctions d’activation modernes',
    formula: 'f(x) = max(0, x) · xΦ(x)',
    tag: '03 / 05',
  },
  {
    id: 'gaussian',
    title: 'Loi Normale',
    subtitle: 'Densité gaussienne multi-variance',
    formula: '𝒩(μ, σ²) · p(x)',
    tag: '04 / 05',
  },
  {
    id: 'linear-regression',
    title: 'Régression Linéaire',
    subtitle: 'Moindres carrés & résidus',
    formula: 'ŷ = w·x + b',
    tag: '05 / 05',
  },
];

const pillars = [
  { id: 'learn', label: 'Apprendre', detail: 'Des mathématiques aux principes premiers' },
  { id: 'build', label: 'Construire', detail: 'Code lisible, systèmes concrets & soignés' },
  { id: 'share', label: 'Partager', detail: 'Articles techniques, communauté & mentorat' },
] as const;

const regPoints = [
  { x: -0.85, y: -0.78 },
  { x: -0.68, y: -0.45 },
  { x: -0.5, y: -0.56 },
  { x: -0.32, y: -0.18 },
  { x: -0.14, y: -0.32 },
  { x: 0.04, y: 0.14 },
  { x: 0.22, y: 0.05 },
  { x: 0.4, y: 0.48 },
  { x: 0.56, y: 0.36 },
  { x: 0.72, y: 0.68 },
  { x: 0.88, y: 0.62 },
];

// Figure-8 immersion of the Klein bottle (clean, sculptural, non-orientable surface)
function kleinPoint(u: number, v: number, r = 2.05) {
  const halfU = u * 0.5;
  const cu = Math.cos(u);
  const su = Math.sin(u);
  const ch = Math.cos(halfU);
  const sh = Math.sin(halfU);
  const sv = Math.sin(v);
  const s2v = Math.sin(2 * v);
  const tube = r + ch * sv - sh * s2v * 0.5;
  return {
    x: tube * cu,
    y: tube * su,
    z: sh * sv + ch * s2v * 0.5,
  };
}

function rotate3D(p: { x: number; y: number; z: number }, yaw: number, pitch: number) {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const x1 = p.x * cy + p.z * sy;
  const z1 = -p.x * sy + p.z * cy;
  const cx = Math.cos(pitch);
  const sx = Math.sin(pitch);
  const y2 = p.y * cx - z1 * sx;
  const z2 = p.y * sx + z1 * cx;
  return { x: x1, y: y2, z: z2 };
}

const HeroShowcase = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const { track } = useTrack();
  const isWeb = track === 'web';

  const [activeFigure, setActiveFigure] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [activePillar, setActivePillar] = useState<(typeof pillars)[number]['id']>('build');

  const isDarkRef = useRef(isDark);
  const isWebRef = useRef(isWeb);
  const figureRef = useRef(0);
  const pointerRef = useRef({ x: 0.52, y: 0.48 });
  const kleinRef = useRef({
    yaw: 0.65,
    pitch: 0.52,
    dragging: false,
    lastX: 0,
    lastY: 0,
    velYaw: 0.005,
    velPitch: 0,
  });

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    isWebRef.current = isWeb;
  }, [isWeb]);

  useEffect(() => {
    figureRef.current = activeFigure;
  }, [activeFigure]);

  // Cycle through the 5 AI/ML figures every 6 seconds so each plot can be appreciated
  useEffect(() => {
    if (isWeb || !autoPlay) return;
    const interval = setInterval(() => {
      setActiveFigure((prev) => (prev + 1) % aiFigures.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isWeb, autoPlay]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawAxes = (ox: number, oy: number, w: number, h: number, dark: boolean) => {
      ctx.save();
      ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.22)' : 'rgba(15, 23, 42, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(ox + w, oy);
      ctx.stroke();

      // Subtle reference horizontal ticks
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = dark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(15, 23, 42, 0.06)';
      for (let i = 1; i <= 2; i++) {
        const y = oy - (h * i) / 3;
        ctx.beginPath();
        ctx.moveTo(ox, y);
        ctx.lineTo(ox + w, y);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.restore();
    };

    // 1. Gradient Descent with refined teal → emerald → indigo → amber contour palette
    const drawGradientDescent = (dark: boolean) => {
      const px = pointerRef.current.x;
      const py = pointerRef.current.y;
      const cx = width * (0.52 + (px - 0.5) * 0.2);
      const cy = height * (0.5 + (py - 0.5) * 0.18);

      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(width, height) * 0.58);
      if (dark) {
        glow.addColorStop(0, 'rgba(45, 212, 191, 0.28)');
        glow.addColorStop(0.32, 'rgba(56, 189, 248, 0.14)');
        glow.addColorStop(0.65, 'rgba(129, 140, 248, 0.08)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        glow.addColorStop(0, 'rgba(13, 148, 136, 0.20)');
        glow.addColorStop(0.36, 'rgba(2, 132, 199, 0.10)');
        glow.addColorStop(0.68, 'rgba(99, 102, 241, 0.06)');
        glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Color ramp from inner minimum (emerald/teal) to outer crest (indigo/amber)
      const lightRamp = [
        'rgba(13, 148, 136, 0.72)',
        'rgba(15, 118, 110, 0.62)',
        'rgba(2, 132, 199, 0.48)',
        'rgba(37, 99, 235, 0.36)',
        'rgba(79, 70, 229, 0.28)',
        'rgba(99, 102, 241, 0.22)',
        'rgba(180, 83, 9, 0.18)',
        'rgba(217, 119, 6, 0.14)',
        'rgba(100, 116, 139, 0.12)',
      ];
      const darkRamp = [
        'rgba(94, 234, 212, 0.85)',
        'rgba(52, 211, 153, 0.68)',
        'rgba(56, 189, 248, 0.52)',
        'rgba(96, 165, 250, 0.40)',
        'rgba(129, 140, 248, 0.32)',
        'rgba(167, 139, 250, 0.24)',
        'rgba(251, 191, 36, 0.20)',
        'rgba(245, 158, 11, 0.14)',
        'rgba(148, 163, 184, 0.12)',
      ];
      const ramp = dark ? darkRamp : lightRamp;

      for (let r = 1; r <= 9; r++) {
        const baseR = r * (Math.min(width, height) * 0.056);
        ctx.beginPath();
        const steps = 110;
        for (let i = 0; i <= steps; i++) {
          const a = (Math.PI * 2 * i) / steps;
          const wave =
            Math.sin(a * 3 + time * 0.8 + r * 0.35) * (4.5 + r * 1.0) +
            Math.cos(a * 2 - time * 0.45 + r * 0.28) * (3.5 + r * 0.7);
          const x = cx + Math.cos(a) * (baseR * 1.32 + wave);
          const y = cy + Math.sin(a) * (baseR * 0.82 + wave * 0.7);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = ramp[r - 1];
        ctx.lineWidth = r <= 2 ? 1.55 : r <= 4 ? 1.25 : 0.95;
        ctx.stroke();
      }

      // Descent trajectory
      const pathPts: { x: number; y: number }[] = [];
      for (let i = 0; i <= 42; i++) {
        const u = i / 42;
        const angle = -2.35 + u * 3.15 + Math.sin(time * 0.45) * 0.06;
        const dist = (1 - u) * Math.min(width, height) * 0.42;
        pathPts.push({
          x: cx + Math.cos(angle) * dist * 1.28,
          y: cy + Math.sin(angle) * dist * 0.82,
        });
      }

      ctx.beginPath();
      pathPts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = dark ? 'rgba(251, 191, 36, 0.75)' : 'rgba(180, 83, 9, 0.65)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.setLineDash([]);

      // Moving optimizer step
      const idx = Math.floor(((Math.sin(time * 0.75 - 1.1) + 1) * 0.5) * 36) + 4;
      const dot = pathPts[Math.min(pathPts.length - 1, idx)];
      const halo = ctx.createRadialGradient(dot.x, dot.y, 0, dot.x, dot.y, 16);
      halo.addColorStop(0, dark ? 'rgba(251, 191, 36, 0.9)' : 'rgba(217, 119, 6, 0.55)');
      halo.addColorStop(1, 'rgba(217, 119, 6, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = dark ? '#FEF3C7' : '#B45309';
      ctx.fill();

      // Minimum pulse
      ctx.beginPath();
      ctx.arc(cx, cy, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = dark ? '#5EEAD4' : '#0D9488';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 9 + Math.sin(time * 2.2) * 3, 0, Math.PI * 2);
      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.45)' : 'rgba(13, 148, 136, 0.35)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    };

    // 2. Sigmoid + derivative bell overlay
    const drawSigmoid = (dark: boolean) => {
      const padX = 44;
      const padY = 48;
      const gw = width - padX * 2;
      const gh = height - padY * 2;
      const midY = padY + gh * 0.5;
      const midX = padX + gw * 0.5;

      // Soft ambient tint
      const g = ctx.createRadialGradient(midX, midY, 10, midX, midY, Math.max(gw, gh) * 0.65);
      g.addColorStop(0, dark ? 'rgba(56, 189, 248, 0.14)' : 'rgba(2, 132, 199, 0.08)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Axes & asymptotes
      ctx.strokeStyle = dark ? 'rgba(148,163,184,0.2)' : 'rgba(15,23,42,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(midX, padY);
      ctx.lineTo(midX, padY + gh);
      ctx.moveTo(padX, padY + gh);
      ctx.lineTo(padX + gw, padY + gh);
      ctx.stroke();

      ctx.setLineDash([4, 5]);
      ctx.strokeStyle = dark ? 'rgba(148,163,184,0.18)' : 'rgba(15,23,42,0.10)';
      ctx.beginPath();
      ctx.moveTo(padX, padY + 8);
      ctx.lineTo(padX + gw, padY + 8);
      ctx.moveTo(padX, midY);
      ctx.lineTo(padX + gw, midY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Derivative curve σ'(z) = σ(z)(1-σ(z)) scaled subtly
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const z = (u - 0.5) * 12;
        const s = 1 / (1 + Math.exp(-z));
        const d = s * (1 - s) * 2.8;
        const x = padX + u * gw;
        const y = padY + gh - d * gh;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(padX + gw, padY + gh);
      ctx.lineTo(padX, padY + gh);
      ctx.closePath();
      ctx.fillStyle = dark ? 'rgba(96, 165, 250, 0.14)' : 'rgba(37, 99, 235, 0.08)';
      ctx.fill();

      // Main sigmoid curve
      const grad = ctx.createLinearGradient(padX, padY + gh, padX + gw, padY);
      if (dark) {
        grad.addColorStop(0, '#818CF8');
        grad.addColorStop(0.5, '#38BDF8');
        grad.addColorStop(1, '#5EEAD4');
      } else {
        grad.addColorStop(0, '#4F46E5');
        grad.addColorStop(0.5, '#0284C7');
        grad.addColorStop(1, '#0D9488');
      }

      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const u = i / 120;
        const z = (u - 0.5) * 12;
        const s = 1 / (1 + Math.exp(-z));
        const x = padX + u * gw;
        const y = padY + 8 + (1 - s) * (gh - 8);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.8;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Animated tracer sliding along curve
      const uT = (Math.sin(time * 0.95) + 1) * 0.5;
      const zT = (uT - 0.5) * 12;
      const sT = 1 / (1 + Math.exp(-zT));
      const xT = padX + uT * gw;
      const yT = padY + 8 + (1 - sT) * (gh - 8);

      ctx.beginPath();
      ctx.setLineDash([3, 3]);
      ctx.moveTo(xT, padY + gh);
      ctx.lineTo(xT, yT);
      ctx.strokeStyle = dark ? 'rgba(94, 234, 212, 0.45)' : 'rgba(13, 148, 136, 0.35)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      const h = ctx.createRadialGradient(xT, yT, 0, xT, yT, 14);
      h.addColorStop(0, dark ? 'rgba(94,234,212,0.85)' : 'rgba(13,148,136,0.45)');
      h.addColorStop(1, 'rgba(13,148,136,0)');
      ctx.fillStyle = h;
      ctx.beginPath();
      ctx.arc(xT, yT, 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(xT, yT, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = dark ? '#FFFFFF' : '#0F766E';
      ctx.fill();
    };

    // 3. ReLU vs GELU
    const drawReluGelu = (dark: boolean) => {
      const padX = 44;
      const padY = 46;
      const gw = width - padX * 2;
      const gh = height - padY * 2;
      const zeroY = padY + gh * 0.78;
      const zeroX = padX + gw * 0.46;

      drawAxes(padX, zeroY, gw, gh * 0.76, dark);
      ctx.strokeStyle = dark ? 'rgba(148,163,184,0.22)' : 'rgba(15,23,42,0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(zeroX, padY);
      ctx.lineTo(zeroX, padY + gh);
      ctx.stroke();

      const gelu = (x: number) => 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x * x * x)));
      const mapX = (x: number) => padX + ((x + 3.2) / 6.4) * gw;
      const mapY = (y: number) => zeroY - (y / 3.2) * (gh * 0.72);

      // ReLU curve (slate cobalt)
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const x = -3.2 + (i / 120) * 6.4;
        const y = Math.max(0, x);
        if (i === 0) ctx.moveTo(mapX(x), mapY(y));
        else ctx.lineTo(mapX(x), mapY(y));
      }
      ctx.strokeStyle = dark ? '#93C5FD' : '#2563EB';
      ctx.lineWidth = 2.1;
      ctx.setLineDash([6, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // GELU curve (mineral teal / emerald)
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const x = -3.2 + (i / 120) * 6.4;
        const y = gelu(x);
        if (i === 0) ctx.moveTo(mapX(x), mapY(y));
        else ctx.lineTo(mapX(x), mapY(y));
      }
      ctx.strokeStyle = dark ? '#5EEAD4' : '#0F766E';
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Animated input sweep dot on GELU
      const xSweep = Math.sin(time * 0.9) * 2.8;
      const sx = mapX(xSweep);
      const sy = mapY(gelu(xSweep));
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = dark ? '#FFFFFF' : '#0F766E';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx, sy, 10, 0, Math.PI * 2);
      ctx.strokeStyle = dark ? 'rgba(94,234,212,0.45)' : 'rgba(15,118,110,0.35)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Compact color legend
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = dark ? '#5EEAD4' : '#0F766E';
      ctx.fillText('— GELU', padX + 8, padY + 14);
      ctx.fillStyle = dark ? '#93C5FD' : '#2563EB';
      ctx.fillText('-- ReLU', padX + 78, padY + 14);
    };

    // 4. Normal / Gaussian Distributions
    const drawGaussian = (dark: boolean) => {
      const padX = 36;
      const padY = 44;
      const gw = width - padX * 2;
      const baseY = height - padY;
      const gh = height - padY * 2;

      drawAxes(padX, baseY, gw, gh, dark);

      const curves = [
        { sigma: 0.72, shift: Math.sin(time * 0.6) * 0.12, stroke: dark ? '#5EEAD4' : '#0D9488', fill: dark ? 'rgba(94,234,212,0.16)' : 'rgba(13,148,136,0.12)' },
        { sigma: 1.12, shift: -Math.sin(time * 0.45) * 0.1, stroke: dark ? '#60A5FA' : '#2563EB', fill: dark ? 'rgba(96,165,250,0.14)' : 'rgba(37,99,235,0.09)' },
        { sigma: 1.65, shift: 0, stroke: dark ? '#FCD34D' : '#B45309', fill: dark ? 'rgba(252,211,77,0.09)' : 'rgba(180,83,9,0.06)' },
      ];

      curves.forEach((c) => {
        ctx.beginPath();
        for (let i = 0; i <= 120; i++) {
          const u = i / 120;
          const xVal = (u - 0.5) * 8 - c.shift;
          const yVal = Math.exp(-0.5 * (xVal / c.sigma) ** 2) / (c.sigma * 1.4);
          const x = padX + u * gw;
          const y = baseY - yVal * gh * 1.75;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c.stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.lineTo(padX + gw, baseY);
        ctx.lineTo(padX, baseY);
        ctx.closePath();
        ctx.fillStyle = c.fill;
        ctx.fill();
      });

      // Mean line
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = dark ? 'rgba(248,250,252,0.35)' : 'rgba(17,24,39,0.22)';
      ctx.beginPath();
      ctx.moveTo(padX + gw / 2, padY + 12);
      ctx.lineTo(padX + gw / 2, baseY);
      ctx.stroke();
      ctx.setLineDash([]);
    };

    // 5. Linear Regression OLS with residual bars
    const drawLinearRegression = (dark: boolean) => {
      const padX = 42;
      const padY = 44;
      const gw = width - padX * 2;
      const gh = height - padY * 2;

      drawAxes(padX, padY + gh, gw, gh, dark);

      const mapX = (x: number) => padX + ((x + 1) / 2) * gw;
      const mapY = (y: number) => padY + gh * 0.5 - y * (gh * 0.44);

      const slope = 0.84 + Math.sin(time * 0.8) * 0.08;
      const intercept = 0.02 + Math.cos(time * 0.65) * 0.04;

      // Soft residual vertical lines
      regPoints.forEach((p) => {
        const predY = slope * p.x + intercept;
        ctx.beginPath();
        ctx.moveTo(mapX(p.x), mapY(p.y));
        ctx.lineTo(mapX(p.x), mapY(predY));
        ctx.strokeStyle = dark ? 'rgba(252, 211, 77, 0.55)' : 'rgba(180, 83, 9, 0.48)';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      });

      // Fitted regression line
      const grad = ctx.createLinearGradient(padX, mapY(-slope), padX + gw, mapY(slope));
      if (dark) {
        grad.addColorStop(0, '#60A5FA');
        grad.addColorStop(1, '#5EEAD4');
      } else {
        grad.addColorStop(0, '#2563EB');
        grad.addColorStop(1, '#0F766E');
      }
      ctx.beginPath();
      ctx.moveTo(mapX(-1), mapY(-slope + intercept));
      ctx.lineTo(mapX(1), mapY(slope + intercept));
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Data points
      regPoints.forEach((p) => {
        ctx.beginPath();
        ctx.arc(mapX(p.x), mapY(p.y), 4.6, 0, Math.PI * 2);
        ctx.fillStyle = dark ? '#F8FAFC' : '#111827';
        ctx.fill();
        ctx.strokeStyle = dark ? '#0D9488' : '#FFFFFF';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });
    };

    // Web Track: Interactive 3D animated Figure-8 Klein Bottle
    const drawKleinBottle = (dark: boolean) => {
      const k = kleinRef.current;
      if (!k.dragging) {
        k.yaw += k.velYaw;
        k.pitch += k.velPitch;
        k.velPitch *= 0.94;
        k.velYaw = k.velYaw * 0.985 + 0.0052 * 0.015;
      }

      const cx = width * 0.5;
      const cy = height * 0.5;
      const focal = Math.min(width, height) * 0.95;

      // Ambient iridescent halo behind bottle
      const g = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.max(width, height) * 0.54);
      if (dark) {
        g.addColorStop(0, 'rgba(94, 234, 212, 0.18)');
        g.addColorStop(0.5, 'rgba(129, 140, 248, 0.10)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        g.addColorStop(0, 'rgba(15, 118, 110, 0.12)');
        g.addColorStop(0.52, 'rgba(37, 99, 235, 0.08)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      const uSteps = 44;
      const vSteps = 22;
      const segments: {
        x1: number; y1: number; x2: number; y2: number;
        z: number; hue: number;
      }[] = [];

      const project = (p: { x: number; y: number; z: number }) => {
        const r = rotate3D(p, k.yaw, k.pitch);
        const dist = 6.2;
        const scale = focal / (dist - r.z);
        return { x: cx + r.x * scale, y: cy - r.y * scale, z: r.z };
      };

      for (let i = 0; i < uSteps; i++) {
        const u1 = (i / uSteps) * Math.PI * 2;
        const u2 = ((i + 1) / uSteps) * Math.PI * 2;
        const hue = 172 + (Math.sin(u1) * 0.5 + 0.5) * 58; // refined teal -> cobalt -> soft indigo
        for (let j = 0; j < vSteps; j++) {
          const v = (j / vSteps) * Math.PI * 2;
          const a = project(kleinPoint(u1, v));
          const b = project(kleinPoint(u2, v));
          segments.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, z: (a.z + b.z) * 0.5, hue });
        }
      }

      // Cross-ribs every 2 steps for sculptural wireframe clarity
      for (let i = 0; i < uSteps; i += 2) {
        const u = (i / uSteps) * Math.PI * 2;
        const hue = 172 + (Math.sin(u) * 0.5 + 0.5) * 58;
        for (let j = 0; j < vSteps; j++) {
          const v1 = (j / vSteps) * Math.PI * 2;
          const v2 = ((j + 1) / vSteps) * Math.PI * 2;
          const a = project(kleinPoint(u, v1));
          const b = project(kleinPoint(u, v2));
          segments.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, z: (a.z + b.z) * 0.5, hue });
        }
      }

      segments.sort((a, b) => a.z - b.z);

      for (const s of segments) {
        const depth = Math.max(0, Math.min(1, (s.z + 2.6) / 5.2));
        const alpha = dark ? 0.12 + depth * 0.58 : 0.14 + depth * 0.55;
        const light = dark ? 62 + depth * 18 : 34 + (1 - depth) * 18;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
        ctx.strokeStyle = `hsla(${s.hue}, 62%, ${light}%, ${alpha})`;
        ctx.lineWidth = 0.65 + depth * 0.75;
        ctx.stroke();
      }
    };

    const draw = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      if (isWebRef.current) {
        drawKleinBottle(isDarkRef.current);
      } else {
        const dark = isDarkRef.current;
        switch (figureRef.current) {
          case 0:
            drawGradientDescent(dark);
            break;
          case 1:
            drawSigmoid(dark);
            break;
          case 2:
            drawReluGelu(dark);
            break;
          case 3:
            drawGaussian(dark);
            break;
          case 4:
            drawLinearRegression(dark);
            break;
          default:
            drawGradientDescent(dark);
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!isWebRef.current) return;
      kleinRef.current.dragging = true;
      kleinRef.current.lastX = e.clientX;
      kleinRef.current.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current.x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      pointerRef.current.y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      if (isWebRef.current && kleinRef.current.dragging) {
        const dx = e.clientX - kleinRef.current.lastX;
        const dy = e.clientY - kleinRef.current.lastY;
        kleinRef.current.lastX = e.clientX;
        kleinRef.current.lastY = e.clientY;
        kleinRef.current.yaw += dx * 0.008;
        kleinRef.current.pitch = Math.max(-1.3, Math.min(1.3, kleinRef.current.pitch + dy * 0.008));
        kleinRef.current.velYaw = dx * 0.0025;
        kleinRef.current.velPitch = dy * 0.002;
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      kleinRef.current.dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    const onPointerLeave = () => {
      pointerRef.current.x = 0.52;
      pointerRef.current.y = 0.48;
    };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  const currentFigure = aiFigures[activeFigure];
  const currentPillar = pillars.find((p) => p.id === activePillar) ?? pillars[1];

  return (
    <div className="relative glass-modal rounded-[1.75rem] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3.5 bg-white/55 border-b border-neutral-900/[0.07]">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-2 h-2 rounded-full bg-accent-dot shrink-0" />
          <span className="font-mono text-xs text-neutral-700 font-medium truncate">
            {isWeb ? 'Bouteille de Klein · 3D' : currentFigure.title}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {!isWeb && (
            <>
              <span className="font-mono text-[10px] text-neutral-500">{currentFigure.tag}</span>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? 'Mettre en pause le défilement' : 'Reprendre le défilement'}
                className="w-7 h-7 rounded-full flex items-center justify-center bg-white/70 border border-neutral-900/10 text-neutral-700 hover:text-neutral-900 transition-colors"
              >
                {autoPlay ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              </button>
            </>
          )}
          {isWeb && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
              <Box className="w-3 h-3" />
              Surface 3D
            </span>
          )}
        </div>
      </div>

      {/* Interactive Canvas */}
      <div className="relative h-[280px] w-full select-none overflow-hidden">
        <canvas
          ref={canvasRef}
          className={`w-full h-full block ${isWeb ? 'cursor-grab active:cursor-grabbing touch-none' : 'cursor-crosshair'}`}
          aria-label={
            isWeb
              ? 'Visualisation 3D interactive et animée de la bouteille de Klein'
              : `Visualisation interactive : ${currentFigure.title}`
          }
        />

        <div className="pointer-events-none absolute top-3.5 left-5 flex items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-400">
            {isWeb ? 'Glisser pour pivoter' : currentFigure.subtitle}
          </span>
        </div>

        <div className="pointer-events-none absolute bottom-3.5 left-5">
          <span className="glass-pill px-3 py-1 rounded-full font-mono text-[11px] text-neutral-800">
            {isWeb ? 'Surface non orientable · χ = 0' : currentFigure.formula}
          </span>
        </div>

        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="glass-pill absolute bottom-3.5 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] text-neutral-800 hover:scale-[1.03] transition-transform"
        >
          <span>Projets</span>
          <ArrowUpRight className="w-3.5 h-3.5 text-accent" />
        </a>
      </div>

      {/* Selector dots (AI track: 5 figures every 3s) */}
      {!isWeb && (
        <div className="px-5 py-2.5 bg-white/35 border-t border-neutral-900/[0.06] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choisir la figure mathématique">
            {aiFigures.map((fig, idx) => {
              const active = idx === activeFigure;
              return (
                <button
                  key={fig.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={fig.title}
                  onClick={() => setActiveFigure(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active ? 'w-7 bg-[var(--accent)]' : 'w-2 bg-neutral-900/15 hover:bg-neutral-900/35'
                  }`}
                />
              );
            })}
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-neutral-500">
            <Sparkles className="w-3 h-3 text-accent" />
            {autoPlay ? 'Auto · 6s' : 'Pause'}
          </span>
        </div>
      )}

      {/* Minimalist interactive focus strip */}
      <div className="p-5 bg-white/40 border-t border-neutral-900/[0.06] flex flex-col gap-4">
        <div
          className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-neutral-900/[0.05] border border-neutral-900/[0.06]"
          role="tablist"
          aria-label="Méthode de travail"
        >
          {pillars.map((pillar) => {
            const active = activePillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePillar(pillar.id)}
                className={`relative py-1.5 px-2 rounded-full font-mono text-[11px] transition-colors ${
                  active ? 'text-neutral-900 font-medium' : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-pillar-active"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_rgba(17,24,39,0.08)]"
                  />
                )}
                <span className="relative z-10">{pillar.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 px-1">
          <p className="text-sm text-neutral-700 leading-snug">
            {currentPillar.detail}
          </p>
          <span className="font-mono text-[11px] text-accent shrink-0 font-medium">
            {isWeb ? 'React · TS' : 'Python · NumPy'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default HeroShowcase;
