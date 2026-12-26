import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  connections: number[];
  pulsePhase: number;
  layer: number;
}

const NeuralBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let nodes: Node[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initNodes();
    };

    const initNodes = () => {
      const count = Math.min(60, Math.floor((canvas.width * canvas.height) / 26000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: Math.random() * 1.6 + 0.7,
        connections: [],
        pulsePhase: Math.random() * Math.PI * 2,
        layer: Math.floor(Math.random() * 3),
      }));
    };

    const lightLayerColors = ['#111827', '#475569', '#94A3B8'];
    const darkLayerColors = ['#F8FAFC', '#CBD5E1', '#64748B'];

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const layerColors = isDarkRef.current ? darkLayerColors : lightLayerColors;
      const lineAlphaBase = isDarkRef.current ? 0.18 : 0.12;

      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
        node.pulsePhase += 0.01;
      });

      nodes.forEach((node, i) => {
        const distances = nodes
          .map((other, j) => ({ idx: j, dist: Math.hypot(node.x - other.x, node.y - other.y) }))
          .filter((d) => d.idx !== i && d.dist < 170)
          .sort((a, b) => a.dist - b.dist)
          .slice(0, 3);
        node.connections = distances.map((d) => d.idx);
      });

      nodes.forEach((node, i) => {
        node.connections.forEach((targetIdx) => {
          if (targetIdx <= i) return;
          const target = nodes[targetIdx];
          const dist = Math.hypot(node.x - target.x, node.y - target.y);
          const opacity = Math.max(0, 1 - dist / 170) * lineAlphaBase;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(target.x, target.y);
          ctx.strokeStyle = layerColors[node.layer];
          ctx.globalAlpha = opacity;
          ctx.lineWidth = 0.6;
          ctx.stroke();
          ctx.globalAlpha = 1;
        });
      });

      nodes.forEach((node) => {
        const pulseFactor = (Math.sin(node.pulsePhase) + 1) / 2;
        const glowRadius = node.radius + pulseFactor * 2.2;
        const color = layerColors[node.layer];
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, glowRadius * 5);
        gradient.addColorStop(0, `${color}${isDarkRef.current ? '22' : '1A'}`);
        gradient.addColorStop(1, `${color}00`);
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowRadius * 5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.globalAlpha = (isDarkRef.current ? 0.25 : 0.18) + pulseFactor * 0.22;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.55 }} />;
};

export default NeuralBackground;
