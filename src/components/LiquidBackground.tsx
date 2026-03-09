import { useEffect, useRef } from 'react';

const LiquidBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Wave parameters
    const waves: Array<{
      y: number;
      length: number;
      amplitude: number;
      speed: number;
      offset: number;
    }> = [];

    for (let i = 0; i < 5; i++) {
      waves.push({
        y: height * (0.3 + i * 0.15),
        length: 0.005 + i * 0.002,
        amplitude: 20 + i * 10,
        speed: 0.02 + i * 0.01,
        offset: i * Math.PI * 0.5,
      });
    }

    let time = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, width, height);

      waves.forEach((wave, index) => {
        ctx.beginPath();
        ctx.moveTo(0, wave.y);

        for (let x = 0; x < width; x += 5) {
          const distanceFromMouse = Math.abs(x - mouseRef.current.x);
          const mouseInfluence = Math.max(0, 1 - distanceFromMouse / 300) * 30;
          
          const y = wave.y + 
            Math.sin(x * wave.length + time * wave.speed + wave.offset) * 
            (wave.amplitude + mouseInfluence * Math.sin(time * 0.05));
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const gradient = ctx.createLinearGradient(0, wave.y - 50, 0, wave.y + 50);
        const alpha = 0.03 + index * 0.01;
        gradient.addColorStop(0, `rgba(255, 255, 255, 0)`);
        gradient.addColorStop(0.5, `rgba(255, 255, 255, ${alpha})`);
        gradient.addColorStop(1, `rgba(255, 255, 255, 0)`);
        
        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 2})`;
        ctx.lineWidth = 1;
        ctx.stroke();
        
        ctx.fillStyle = gradient;
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.fill();
      });

      time += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
};

export default LiquidBackground;
