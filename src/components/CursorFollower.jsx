import { useEffect, useRef } from 'react';

export default function CursorFollower() {
  const follower = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let frame = 0;
    let lastBurst = 0;
    let particleCount = 0;
    function moveFollower(event) {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        follower.current?.style.setProperty('--cursor-x', `${event.clientX}px`);
        follower.current?.style.setProperty('--cursor-y', `${event.clientY}px`);
        if (event.timeStamp - lastBurst > 90) {
          lastBurst = event.timeStamp;
          if (Math.random() > 0.68) {
            const particle = document.createElement('span');
            particle.className = `cursor-particle ${particleCount++ % 2 ? 'is-ivory' : 'is-olive'}`;
            particle.style.left = `${event.clientX}px`;
            particle.style.top = `${event.clientY}px`;
            document.body.appendChild(particle);
            window.setTimeout(() => particle.remove(), 700);
          }
        }
      });
    }

    window.addEventListener('pointermove', moveFollower, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', moveFollower);
    };
  }, []);

  return <div ref={follower} className="cursor-follower" aria-hidden="true" />;
}
