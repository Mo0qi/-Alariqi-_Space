import { useEffect } from 'react';

/** Aurora gradient + geometric lines + ambient glows background */
export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden" aria-hidden="true">
      {/* Base color */}
      <div className="absolute inset-0 bg-[#0B0B0F]" />

      {/* Aurora blobs */}
      <div className="aurora">
        <div className="aurora-blob aurora-blob-1" />
        <div className="aurora-blob aurora-blob-2" />
        <div className="aurora-blob aurora-blob-3" />
      </div>

      {/* Grid dots */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
        }}
      />

      {/* Geometric tech lines */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/15 to-transparent" />

      {/* Subtle conic shimmer */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] opacity-[0.04]"
        style={{
          background: 'conic-gradient(from 180deg at 50% 50%, #7C3AED, #F59E0B, #7C3AED)',
          filter: 'blur(120px)',
        }}
      />
    </div>
  );
}

/** Magnetic cursor follower */
export function Cursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const glow = document.getElementById('cursor-glow');
    if (!cursor || !glow) return;

    let mouseX = 0, mouseY = 0;
    let glowX = 0, glowY = 0;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.left = `${mouseX}px`;
      cursor.style.top = `${mouseY}px`;
    };

    const animate = () => {
      glowX += (mouseX - glowX) * 0.1;
      glowY += (mouseY - glowY) * 0.1;
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;
      rafId = requestAnimationFrame(animate);
    };

    const onEnter = () => {
      cursor.classList.add('cursor-hover');
      glow.classList.add('cursor-hover');
    };
    const onLeave = () => {
      cursor.classList.remove('cursor-hover');
      glow.classList.remove('cursor-hover');
    };
    const onClick = () => {
      cursor.classList.add('cursor-click');
      setTimeout(() => cursor.classList.remove('cursor-click'), 150);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('click', onClick);

    // Re-bind interactables periodically (for dynamically added elements)
    const bindInteractables = () => {
      const interactables = document.querySelectorAll('a, button, [data-hover], input, textarea, select');
      interactables.forEach((el) => {
        if ((el as HTMLElement).dataset.cursorBound) return;
        (el as HTMLElement).dataset.cursorBound = 'true';
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    };
    bindInteractables();
    const interval = setInterval(bindInteractables, 2000);

    animate();
    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(rafId);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <div id="cursor" />
      <div id="cursor-glow" />
    </>
  );
}
