import React, { useEffect, useRef } from 'react';

interface StarFieldProps {
  intensity?: 'calm' | 'active' | 'supernova';
}

export const StarField: React.FC<StarFieldProps> = ({ intensity = 'calm' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStars();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    interface Star {
      x: number;
      y: number;
      radius: number;
      alpha: number;
      targetAlpha: number;
      twinkleSpeed: number;
      color: string;
      vx: number;
      vy: number;
    }

    interface ShootingStar {
      x: number;
      y: number;
      length: number;
      speed: number;
      angle: number;
      opacity: number;
      active: boolean;
    }

    interface TouchSparkle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
      decay: number;
      isHeart?: boolean;
    }

    let stars: Star[] = [];
    let shootingStars: ShootingStar[] = [];
    let touchSparkles: TouchSparkle[] = [];

    const starCount = Math.min(Math.floor((width * height) / 4200), 160);
    const starColors = [
      '#FFFFFF',
      '#FDF4DC', // Warm starlight
      '#FED7AA', // Peach
      '#DDD6FE', // Soft lilac
      '#BAE6FD', // Sky starlight
      '#FBCFE8', // Soft pink
    ];

    const initStars = () => {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.4,
          alpha: Math.random() * 0.8 + 0.2,
          targetAlpha: Math.random() * 0.8 + 0.2,
          twinkleSpeed: Math.random() * 0.015 + 0.005,
          color: starColors[Math.floor(Math.random() * starColors.length)],
          vx: (Math.random() - 0.5) * 0.04,
          vy: (Math.random() - 0.5) * 0.04,
        });
      }
    };

    initStars();

    const spawnShootingStar = () => {
      if (shootingStars.filter((s) => s.active).length >= 2) return;
      shootingStars.push({
        x: Math.random() * (width * 0.8),
        y: Math.random() * (height * 0.4),
        length: Math.random() * 80 + 50,
        speed: Math.random() * 4 + 3.5,
        angle: Math.PI / 4 + (Math.random() * 0.2 - 0.1),
        opacity: 1,
        active: true,
      });
    };

    // Spawn touch sparkles on pointer movement / tap
    const addSparkles = (clientX: number, clientY: number, count: number = 6) => {
      const colors = ['#F472B6', '#FBBF24', '#C084FC', '#FFFFFF'];
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2.5 + 0.8;
        touchSparkles.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          size: Math.random() * 3 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          decay: Math.random() * 0.02 + 0.02,
          isHeart: i % 3 === 0,
        });
      }
      if (touchSparkles.length > 50) {
        touchSparkles.splice(0, touchSparkles.length - 50);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      addSparkles(e.clientX, e.clientY, 6);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && Math.random() > 0.7) {
        addSparkles(e.clientX, e.clientY, 2);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let shootingStarTimer = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Ambient radial nebulae
      const gradient1 = ctx.createRadialGradient(
        width * 0.3,
        height * 0.25,
        0,
        width * 0.3,
        height * 0.25,
        width * 0.6
      );
      gradient1.addColorStop(0, 'rgba(88, 28, 135, 0.15)');
      gradient1.addColorStop(1, 'rgba(88, 28, 135, 0)');
      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, width, height);

      const gradient2 = ctx.createRadialGradient(
        width * 0.75,
        height * 0.65,
        0,
        width * 0.75,
        height * 0.65,
        width * 0.5
      );
      gradient2.addColorStop(0, 'rgba(219, 39, 119, 0.08)');
      gradient2.addColorStop(1, 'rgba(219, 39, 119, 0)');
      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, width, height);

      // Draw background stars
      for (let i = 0; i < stars.length; i++) {
        const star = stars[i];

        if (Math.abs(star.alpha - star.targetAlpha) < 0.02) {
          star.targetAlpha = Math.random() * 0.8 + 0.15;
        } else {
          star.alpha += (star.targetAlpha - star.alpha) * star.twinkleSpeed;
        }

        star.x += star.vx;
        star.y += star.vy;
        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;
        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha;
        ctx.fill();

        if (star.radius > 1.2) {
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = star.color;
          ctx.globalAlpha = star.alpha * 0.25;
          ctx.fill();
        }
      }

      // Draw touch sparkles
      for (let i = touchSparkles.length - 1; i >= 0; i--) {
        const sp = touchSparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= sp.decay;

        if (sp.alpha <= 0) {
          touchSparkles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.globalAlpha = 1;

      // Shooting stars
      shootingStarTimer++;
      if (shootingStarTimer > 300) {
        shootingStarTimer = 0;
        if (Math.random() > 0.4) {
          spawnShootingStar();
        }
      }

      for (let i = shootingStars.length - 1; i >= 0; i--) {
        const s = shootingStars[i];
        if (!s.active) continue;

        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.opacity -= 0.012;

        if (s.opacity <= 0 || s.x > width || s.y > height) {
          s.active = false;
          shootingStars.splice(i, 1);
          continue;
        }

        const tailX = s.x - Math.cos(s.angle) * s.length;
        const tailY = s.y - Math.sin(s.angle) * s.length;

        const lineGrad = ctx.createLinearGradient(tailX, tailY, s.x, s.y);
        lineGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        lineGrad.addColorStop(0.7, `rgba(254, 240, 138, ${s.opacity * 0.4})`);
        lineGrad.addColorStop(1, `rgba(255, 255, 255, ${s.opacity * 0.95})`);

        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden gpu">
      {/* Radial Galactic Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #1A0B2E 0%, #0F0C29 50%, #05051A 100%)',
        }}
      />
      
      {/* Glowing Blur Orbs */}
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-600/15 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-pink-600/15 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Crescent Moon */}
      <div className="absolute top-10 right-10 md:top-12 md:right-16 opacity-35 select-none pointer-events-none transition-opacity hover:opacity-50">
        <svg width="72" height="72" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="filter drop-shadow-[0_0_15px_rgba(255,249,229,0.4)]">
          <path d="M80 20C60 20 40 40 40 70C40 85 50 95 60 100C30 100 0 75 0 45C0 15 35 0 70 0C85 0 95 5 100 10C90 15 80 15 80 20Z" fill="#FFF9E5" />
        </svg>
      </div>

      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};

