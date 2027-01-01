import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SPRING_TILT, EASE_OUT } from '../utils/motion';
import { useSmoothScroll } from '../context/SmoothScrollContext';

const STACK_LAYERS = [
  {
    id: 'devsecops',
    code: '03',
    label: 'DEVSECOPS',
    title: 'Supply Chain & Zero-Trust',
    count: '04',
    baseY: 54,
  },
  {
    id: 'sre',
    code: '02',
    label: 'SRE',
    title: 'Observability & SLO Recovery',
    count: '05',
    baseY: 146,
  },
  {
    id: 'devops',
    code: '01',
    label: 'DEVOPS',
    title: 'AWS EKS, Terraform & GitOps',
    count: '03',
    baseY: 238,
  },
];

export default function IsometricStack3D({ activeTrack, onSelectTrack }) {
  const { scrollTo } = useSmoothScroll();
  const containerRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [finePointer, setFinePointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), SPRING_TILT);
  const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), SPRING_TILT);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    setFinePointer(window.matchMedia('(hover: hover) and (pointer: fine)').matches);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleMouseMove = (e) => {
    if (!finePointer || reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHoveredId(null);
  };

  const handleLayerClick = (trackId) => {
    onSelectTrack(trackId);
    scrollTo('#projects');
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full select-none"
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={
          finePointer && !reducedMotion
            ? {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="w-full"
      >
        <svg
          viewBox="0 0 440 344"
          className="w-full h-auto block overflow-visible"
          role="group"
          aria-label="Interactive isometric infrastructure stack: DevOps, SRE, and DevSecOps layers"
        >
          {/* Quiet Drafting Base Plane */}
          <polygon
            points="220,332 404,282 220,232 36,282"
            fill="#EAE7DF"
            stroke="rgba(17,17,16,0.14)"
            strokeWidth="1"
          />

          {/* Vertical Signal Axes */}
          <line x1="116" y1="84" x2="116" y2="278" stroke="rgba(17,17,16,0.16)" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="324" y1="84" x2="324" y2="278" stroke="rgba(17,17,16,0.16)" strokeWidth="1" strokeDasharray="3 3" />

          {/* Surgical Safety Orange Signal Pulse */}
          {!reducedMotion && (
            <>
              <circle r="3.5" fill="#E84A1A" stroke="#F4F3EE" strokeWidth="1.2">
                <animateMotion dur="2.8s" repeatCount="indefinite" path="M 116 272 L 116 84" />
              </circle>
              <circle r="3" fill="#111110" stroke="#F4F3EE" strokeWidth="1.2">
                <animateMotion dur="3.4s" repeatCount="indefinite" path="M 324 84 L 324 272" />
              </circle>
            </>
          )}

          {[...STACK_LAYERS].reverse().map((layer, revIdx) => {
            const isHovered = hoveredId === layer.id;
            const isActive = activeTrack === layer.id;
            const isHighlighted = isHovered || isActive;
            const y = layer.baseY;
            const liftY = isHovered ? -10 : isActive ? -5 : 0;

            return (
              <motion.g
                key={layer.id}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: liftY }}
                transition={{
                  opacity: { duration: 0.38, delay: 0.09 * revIdx, ease: EASE_OUT },
                  y: { type: 'spring', stiffness: 360, damping: 28 },
                }}
                onMouseEnter={() => setHoveredId(layer.id)}
                onMouseLeave={() => setHoveredId((prev) => (prev === layer.id ? null : prev))}
                onClick={() => handleLayerClick(layer.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleLayerClick(layer.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${layer.code} ${layer.label}: ${layer.title} — click to filter projects`}
                className="cursor-pointer focus:outline-none"
              >
                {/* Soft Contact Shadow */}
                <polygon
                  points={`220,${y + 66} 396,${y + 20} 220,${y - 26} 44,${y + 20}`}
                  fill="rgba(17,17,16,0.05)"
                />

                {/* Left Extruded Architectural Face */}
                <polygon
                  points={`44,${y + 10} 220,${y + 56} 220,${y + 70} 44,${y + 24}`}
                  fill={isHighlighted ? '#111110' : '#EAE7DF'}
                  stroke={isHighlighted ? '#111110' : 'rgba(17,17,16,0.28)'}
                  strokeWidth="1.1"
                />

                {/* Right Extruded Architectural Face */}
                <polygon
                  points={`220,${y + 56} 396,${y + 10} 396,${y + 24} 220,${y + 70}`}
                  fill={isHighlighted ? '#E84A1A' : '#DFDCD2'}
                  stroke={isHighlighted ? '#111110' : 'rgba(17,17,16,0.28)'}
                  strokeWidth="1.1"
                />

                {/* Matte Paper Top Deck */}
                <polygon
                  points={`220,${y - 36} 396,${y + 10} 220,${y + 56} 44,${y + 10}`}
                  fill="#FAF9F5"
                  stroke={isHighlighted ? '#E84A1A' : '#111110'}
                  strokeWidth={isHighlighted ? '1.6' : '1.15'}
                />

                {/* Index + Track Label */}
                <text
                  x="220"
                  y={y + 4}
                  textAnchor="middle"
                  fill={isHighlighted ? '#E84A1A' : '#111110'}
                  fontSize="12"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                  letterSpacing="0.06em"
                >
                  {layer.code} / {layer.label}
                </text>

                {/* Crisp Subtitle */}
                <text
                  x="220"
                  y={y + 22}
                  textAnchor="middle"
                  fill="#5A5852"
                  fontSize="10.5"
                  fontFamily="Inter, sans-serif"
                  fontWeight="500"
                >
                  {layer.title}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </motion.div>

      <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#7B7870] px-1">
        <span>Interactive stack — click a layer to filter</span>
        <span className="text-[#111110] font-medium">
          {hoveredId ? hoveredId.toUpperCase() : '10 Systems'}
        </span>
      </div>
    </div>
  );
}
