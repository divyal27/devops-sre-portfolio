import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SPRING_TILT, EASE_OUT } from '../utils/motion';

const STACK_LAYERS = [
  {
    id: 'devsecops',
    code: '03 / DEVSECOPS',
    title: 'Security & Zero-Trust Mesh',
    sub: 'SentinelOps · Cosign · Kyverno · Vault · Falco',
    count: '04',
    baseY: 56,
  },
  {
    id: 'sre',
    code: '02 / SRE',
    title: 'Observability & Auto-Remediation',
    sub: 'SentinelOps · OTel · Prometheus · SLOs · KEDA',
    count: '05',
    baseY: 144,
  },
  {
    id: 'devops',
    code: '01 / DEVOPS',
    title: 'Cloud IaC & GitOps Delivery',
    sub: 'SentinelOps · AWS EKS · Terraform · Argo CD',
    count: '03',
    baseY: 232,
  },
];

export default function IsometricStack3D({ activeTrack, onSelectTrack }) {
  const containerRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [finePointer, setFinePointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothRotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), SPRING_TILT);
  const smoothRotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), SPRING_TILT);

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
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative border border-[#D6D3C9] bg-[#FAF9F5] p-4 sm:p-5 select-none"
      style={{ perspective: 900 }}
    >
      {/* Corner registration marks */}
      <span aria-hidden="true" className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#E84A1A] pointer-events-none" />
      <span aria-hidden="true" className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#141413] pointer-events-none" />
      <span aria-hidden="true" className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#141413] pointer-events-none" />
      <span aria-hidden="true" className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#E84A1A] pointer-events-none" />

      <div className="flex items-center justify-between gap-2 pb-3 mb-2 border-b border-[#D6D3C9] font-mono text-[10px] uppercase tracking-[0.14em]">
        <span className="text-[#141413] font-semibold">ISO-STACK // 3-LAYER ARCHITECTURE</span>
        <span className="text-[#7A776E]">CLICK LAYER TO FILTER</span>
      </div>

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
          viewBox="0 0 420 340"
          className="w-full h-auto block overflow-visible"
          role="group"
          aria-label="Interactive 3D isometric infrastructure stack: DevOps, SRE, and DevSecOps layers"
        >
          {/* Base Reference Grid Ellipse / Shadow Plane */}
          <polygon
            points="210,322 384,274 210,226 36,274"
            fill="#ECEAE2"
            stroke="#D6D3C9"
            strokeWidth="1"
            strokeDasharray="3 3"
          />

          {/* Vertical Inter-Layer Signal Bus Lines */}
          <line x1="110" y1="88" x2="110" y2="270" stroke="#D6D3C9" strokeWidth="1.25" strokeDasharray="3 3" />
          <line x1="310" y1="88" x2="310" y2="270" stroke="#D6D3C9" strokeWidth="1.25" strokeDasharray="3 3" />

          {/* Animated Signal Packets flowing between layers */}
          {!reducedMotion && (
            <>
              <circle r="3.5" fill="#E84A1A" stroke="#FAF9F5" strokeWidth="1">
                <animateMotion dur="2.6s" repeatCount="indefinite" path="M 110 264 L 110 88" />
              </circle>
              <circle r="3.5" fill="#1D6F42" stroke="#FAF9F5" strokeWidth="1">
                <animateMotion dur="3.1s" repeatCount="indefinite" path="M 310 88 L 310 264" />
              </circle>
            </>
          )}

          {/* Render Bottom-to-Top for true 3D Painter's Order */}
          {[...STACK_LAYERS].reverse().map((layer, revIdx) => {
            const isHovered = hoveredId === layer.id;
            const isActive = activeTrack === layer.id;
            const isHighlighted = isHovered || isActive;
            const y = layer.baseY;
            const liftY = isHovered ? -9 : isActive ? -5 : 0;

            return (
              <motion.g
                key={layer.id}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: liftY }}
                transition={{
                  opacity: { duration: 0.35, delay: 0.08 * revIdx, ease: EASE_OUT },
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
                aria-label={`${layer.code} ${layer.title} — click to filter projects`}
                className="cursor-pointer focus:outline-none"
              >
                {/* Drop shadow plane */}
                <polygon
                  points={`210,${y + 62} 376,${y + 20} 210,${y - 22} 44,${y + 20}`}
                  fill="rgba(20,20,19,0.06)"
                />

                {/* Left Extruded Thickness Face */}
                <polygon
                  points={`44,${y + 10} 210,${y + 52} 210,${y + 66} 44,${y + 24}`}
                  fill={isHighlighted ? '#141413' : '#ECEAE2'}
                  stroke={isHighlighted ? '#141413' : '#9E9A8E'}
                  strokeWidth="1.2"
                />

                {/* Right Extruded Thickness Face */}
                <polygon
                  points={`210,${y + 52} 376,${y + 10} 376,${y + 24} 210,${y + 66}`}
                  fill={isHighlighted ? '#E84A1A' : '#DCD9CE'}
                  stroke={isHighlighted ? '#141413' : '#9E9A8E'}
                  strokeWidth="1.2"
                />

                {/* Top Isometric Deck */}
                <polygon
                  points={`210,${y - 32} 376,${y + 10} 210,${y + 52} 44,${y + 10}`}
                  fill={isHighlighted ? '#FAF9F5' : '#F4F3EE'}
                  stroke={isHighlighted ? '#E84A1A' : '#141413'}
                  strokeWidth={isHighlighted ? '1.8' : '1.25'}
                />

                {/* Layer Code + Count Badge */}
                <text
                  x="210"
                  y={y + 2}
                  textAnchor="middle"
                  fill={isHighlighted ? '#E84A1A' : '#141413'}
                  fontSize="11.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  {layer.code}  [{layer.count}]
                </text>

                {/* Layer Title */}
                <text
                  x="210"
                  y={y + 18}
                  textAnchor="middle"
                  fill="#141413"
                  fontSize="10.5"
                  fontFamily="Space Grotesk, Inter, sans-serif"
                  fontWeight="600"
                >
                  {layer.title}
                </text>

                {/* Layer Tech Subline */}
                <text
                  x="210"
                  y={y + 32}
                  textAnchor="middle"
                  fill="#57554E"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {layer.sub}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </motion.div>

      {/* Compact Interactive Legend */}
      <div className="pt-3 mt-1 border-t border-[#D6D3C9] flex items-center justify-between gap-2 font-mono text-[10px] text-[#57554E]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 bg-[#E84A1A] inline-block" aria-hidden="true" />
          <span>CI/CD & TELEMETRY SIGNAL</span>
        </span>
        <span className="text-[#141413] font-medium">
          {hoveredId ? `TARGET: ${hoveredId.toUpperCase()}` : '10 VERIFIED REPOS'}
        </span>
      </div>
    </div>
  );
}
