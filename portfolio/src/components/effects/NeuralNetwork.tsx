import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  layer: number;
  radius: number;
  pulsePhase: number;
}

interface Connection {
  from: number;
  to: number;
  weight: number;
  pulseOffset: number;
}

export default function NeuralNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    resize();

    // Create neural network structure
    const layers = [4, 6, 8, 6, 4, 2];
    const nodes: Node[] = [];
    const connections: Connection[] = [];

    const buildNetwork = () => {
      nodes.length = 0;
      connections.length = 0;

      const w = canvas.width;
      const h = canvas.height;
      const layerSpacing = w / (layers.length + 1);

      layers.forEach((count, layerIdx) => {
        const nodeSpacing = h / (count + 1);
        for (let i = 0; i < count; i++) {
          nodes.push({
            x: layerSpacing * (layerIdx + 1),
            y: nodeSpacing * (i + 1),
            layer: layerIdx,
            radius: 3 + Math.random() * 2,
            pulsePhase: Math.random() * Math.PI * 2,
          });
        }
      });

      // Connect adjacent layers
      let startIdx = 0;
      for (let l = 0; l < layers.length - 1; l++) {
        const nextStart = startIdx + layers[l];
        for (let i = 0; i < layers[l]; i++) {
          for (let j = 0; j < layers[l + 1]; j++) {
            if (Math.random() > 0.3) {
              connections.push({
                from: startIdx + i,
                to: nextStart + j,
                weight: Math.random(),
                pulseOffset: Math.random() * Math.PI * 2,
              });
            }
          }
        }
        startIdx = nextStart;
      }
    };

    buildNetwork();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      // Draw connections
      connections.forEach((conn) => {
        const from = nodes[conn.from];
        const to = nodes[conn.to];
        const pulse = Math.sin(time * 2 + conn.pulseOffset) * 0.5 + 0.5;

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = `rgba(0, 229, 255, ${0.03 + pulse * 0.08 * conn.weight})`;
        ctx.lineWidth = 0.5 + conn.weight * 0.5;
        ctx.stroke();

        // Data pulse traveling along connection
        const t = (Math.sin(time * 3 + conn.pulseOffset) + 1) / 2;
        const px = from.x + (to.x - from.x) * t;
        const py = from.y + (to.y - from.y) * t;

        ctx.beginPath();
        ctx.arc(px, py, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${0.2 * pulse})`;
        ctx.fill();
      });

      // Draw nodes
      nodes.forEach((node) => {
        const pulse = Math.sin(time * 2 + node.pulsePhase) * 0.5 + 0.5;
        const r = node.radius + pulse * 1.5;

        // Outer glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, r * 4);
        gradient.addColorStop(0, `rgba(0, 229, 255, ${0.15 * pulse})`);
        gradient.addColorStop(1, 'rgba(0, 229, 255, 0)');
        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 4, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, ${0.4 + pulse * 0.4})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    window.addEventListener('resize', () => {
      resize();
      buildNetwork();
    });

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.4 }}
    />
  );
}
