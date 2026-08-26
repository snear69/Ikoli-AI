import React, { useEffect, useRef } from 'react';

export const AkweteCanvas: React.FC<{ className?: string }> = ({ className = "" }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 800);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 450);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Grid of woven nodes
    const cols = 14;
    const rows = 9;
    const nodes: { x: number; y: number; originX: number; originY: number; vx: number; vy: number; phase: number; radius: number; state: string }[] = [];
    const stateNames = ['Abia', 'Anambra', 'Ebonyi', 'Enugu', 'Imo', 'Delta', 'Taraba'];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (width / (cols + 1)) * (c + 1) + ((r % 2 === 0) ? 0 : (width / (cols + 1)) * 0.5);
        const y = (height / (rows + 1)) * (r + 1);
        nodes.push({
          x,
          y,
          originX: x,
          originY: y,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          phase: Math.random() * Math.PI * 2,
          radius: Math.random() * 2.5 + 2,
          state: stateNames[(r * cols + c) % stateNames.length],
        });
      }
    }

    let mouseX = width / 2;
    let mouseY = height / 2;
    let isHovering = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      isHovering = true;
    };

    const handleMouseLeave = () => {
      isHovering = false;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      // Background subtle gradient
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, 'rgba(26, 19, 14, 0.95)');
      bgGrad.addColorStop(1, 'rgba(43, 29, 21, 0.98)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw diamond geometric grid lines (traditional Akwete weave)
      ctx.lineWidth = 1;

      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];

        // Animate gentle floating
        n1.x = n1.originX + Math.sin(time + n1.phase) * 6;
        n1.y = n1.originY + Math.cos(time * 0.8 + n1.phase) * 5;

        // Interactive mouse tension
        if (isHovering) {
          const dx = mouseX - n1.x;
          const dy = mouseY - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const force = (140 - dist) / 140;
            n1.x += (dx / dist) * force * 15;
            n1.y += (dy / dist) * force * 15;
          }
        }

        // Connect nearby nodes with woven threads
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          const maxDist = width / cols * 1.65;
          if (dist < maxDist) {
            const alpha = Math.max(0, 1 - dist / maxDist) * 0.35;
            const isHighlighted = isHovering && Math.sqrt((mouseX - n1.x) ** 2 + (mouseY - n1.y) ** 2) < 160;

            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);

            if (isHighlighted) {
              ctx.strokeStyle = `rgba(212, 167, 61, ${alpha * 2.2})`;
              ctx.lineWidth = 1.6;
            } else {
              ctx.strokeStyle = `rgba(201, 122, 74, ${alpha})`;
              ctx.lineWidth = 0.9;
            }
            ctx.stroke();
          }
        }
      }

      // Draw data nodes & pulsing sparks
      nodes.forEach((n, idx) => {
        const pulse = (Math.sin(time * 2 + n.phase) + 1) * 0.5;
        const isNearMouse = isHovering && Math.sqrt((mouseX - n.x) ** 2 + (mouseY - n.y) ** 2) < 120;

        // Outer aura
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + pulse * 3 + (isNearMouse ? 4 : 0), 0, Math.PI * 2);
        ctx.fillStyle = isNearMouse
          ? 'rgba(212, 167, 61, 0.4)'
          : (idx % 3 === 0 ? 'rgba(201, 122, 74, 0.25)' : 'rgba(63, 90, 62, 0.25)');
        ctx.fill();

        // Core node
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isNearMouse
          ? '#D4A73D'
          : (idx % 3 === 0 ? '#C97A4A' : '#5B8659');
        ctx.fill();

        // Optional tiny data tag when close to cursor
        if (isNearMouse && idx % 4 === 0) {
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillStyle = '#FAF4EA';
          ctx.fillText(`SENTINEL-${n.state.toUpperCase()}`, n.x + 8, n.y - 8);
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={`relative w-full h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#D4A73D]/30 shadow-2xl ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block cursor-crosshair" />
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none text-xs text-cream-100/70 font-mono bg-charcoal-800/80 backdrop-blur-md px-4 py-2 rounded-lg border border-gold/20">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold animate-ping"></span>
          <span>Akwete Woven Tapestry ↔ Living Interoperable Data Mesh</span>
        </span>
        <span className="hidden sm:inline text-gold/90">Hover to trace data pathways</span>
      </div>
    </div>
  );
};
