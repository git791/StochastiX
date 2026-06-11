import { useMemo } from 'react';

/**
 * PetalAnimation — Continuous CSS-animated falling cherry blossom petals.
 * Renders 18 petal elements with randomized properties for organic feel.
 * Fixed position, non-interactive, z-index behind all content.
 */
export default function PetalAnimation() {
  const petals = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => {
      // Simple pure deterministic pseudo-random generator
      const rand = (seed) => {
        const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
        return x - Math.floor(x);
      };

      const size = 8 + rand(1) * 14;
      const left = rand(2) * 100;
      const delay = rand(3) * 12;
      const duration = 8 + rand(4) * 10;
      const drift = -60 + rand(5) * 120;
      const rotation = 360 + rand(6) * 720;

      return {
        id: i,
        style: {
          width: `${size}px`,
          height: `${size * 0.65}px`,
          left: `${left}%`,
          top: '-20px',
          animationName: 'petal-fall',
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          '--petal-drift': `${drift}px`,
          '--petal-rotation': `${rotation}deg`,
          opacity: 0,
        },
      };
    });
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      {petals.map(petal => (
        <div key={petal.id} className="petal" style={petal.style}>
          <div className="petal-shape" />
        </div>
      ))}
    </div>
  );
}
