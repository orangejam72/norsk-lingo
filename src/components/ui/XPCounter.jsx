import { useEffect, useRef, useState } from 'react';

export default function XPCounter({ xp }) {
  const [display, setDisplay] = useState(xp);
  const prevRef = useRef(xp);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (xp !== prevRef.current) {
      setAnimate(true);
      const timer = setTimeout(() => setAnimate(false), 600);
      prevRef.current = xp;
      setDisplay(xp);
      return () => clearTimeout(timer);
    }
  }, [xp]);

  return (
    <span style={{
      fontWeight: 800,
      color: 'var(--yellow)',
      fontSize: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 3,
      animation: animate ? 'xp-count .6s ease' : 'none',
    }}>
      ⭐ {display}
    </span>
  );
}
