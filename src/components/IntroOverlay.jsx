import { useEffect, useState } from 'react';

export default function IntroOverlay() {
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;

    const exitTimer = window.setTimeout(() => setLeaving(true), 1800);
    const removeTimer = window.setTimeout(() => setVisible(false), 2450);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div className={`intro-overlay ${leaving ? 'is-leaving' : ''}`} aria-hidden="true">
      <div className="intro-mark">Dhanush Kaparthi</div>
      <div className="intro-caption">
        <span>INDEPENDENT MIND</span>
        <span>CREATIVE ENGINEER</span>
      </div>
      <div className="intro-progress"><span /></div>
    </div>
  );
}
