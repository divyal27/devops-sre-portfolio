import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, FileCode2 } from 'lucide-react';
import { EASE_OUT } from '../utils/motion';

const NODE_W = 136;
const NODE_H = 60;
const DEPTH = 6;

const STATUS_STYLES = {
  source: { stroke: '#141413', badge: '#141413', bevel: '#D6D3C9', label: 'INPUT' },
  process: { stroke: '#57554E', badge: '#57554E', bevel: '#DFDDD4', label: 'STAGE' },
  gate: { stroke: '#B91C1C', badge: '#B91C1C', bevel: '#E7D5D2', label: 'GATE' },
  healthy: { stroke: '#1D6F42', badge: '#1D6F42', bevel: '#D3E2D9', label: 'TARGET' },
  alert: { stroke: '#B45309', badge: '#B45309', bevel: '#E9DFD1', label: 'SIGNAL' },
};

function buildEdgePath(fromNode, toNode) {
  const x1 = fromNode.x + NODE_W / 2;
  const y1 = fromNode.y + NODE_H / 2;
  const x2 = toNode.x + NODE_W / 2;
  const y2 = toNode.y + NODE_H / 2;

  const dx = x2 - x1;
  const dy = y2 - y1;

  let sx = x1;
  let sy = y1;
  let tx = x2;
  let ty = y2;

  if (Math.abs(dx) >= Math.abs(dy)) {
    sx = dx >= 0 ? fromNode.x + NODE_W + DEPTH : fromNode.x;
    tx = dx >= 0 ? toNode.x : toNode.x + NODE_W + DEPTH;
  } else {
    sy = dy >= 0 ? fromNode.y + NODE_H + DEPTH : fromNode.y;
    ty = dy >= 0 ? toNode.y : toNode.y + NODE_H + DEPTH;
  }

  const mx = (sx + tx) / 2;
  const my = (sy + ty) / 2;

  if (Math.abs(dy) < 12) {
    return {
      d: `M ${sx} ${sy} L ${tx} ${ty}`,
      lx: mx,
      ly: sy - 10,
    };
  }

  if (Math.abs(dx) < 12) {
    return {
      d: `M ${sx} ${sy} L ${tx} ${ty}`,
      lx: sx + 12,
      ly: my,
    };
  }

  const c1x = Math.abs(dx) >= Math.abs(dy) ? mx : sx;
  const c1y = Math.abs(dx) >= Math.abs(dy) ? sy : my;
  const c2x = Math.abs(dx) >= Math.abs(dy) ? mx : tx;
  const c2y = Math.abs(dx) >= Math.abs(dy) ? ty : my;

  return {
    d: `M ${sx} ${sy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${tx} ${ty}`,
    lx: mx,
    ly: my - 9,
  };
}

export default function ArchitectureSchematic({ schematic, projectId }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState(
    schematic.steps[0]?.nodeId || schematic.nodes[0]?.id
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    setStepIndex(0);
    setSelectedNodeId(schematic.steps[0]?.nodeId || schematic.nodes[0]?.id);
    setIsPlaying(true);
  }, [projectId, schematic]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    if (mq.matches) setIsPlaying(false);
    const handler = (e) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        const next = (prev + 1) % schematic.steps.length;
        const nextNodeId = schematic.steps[next]?.nodeId;
        if (nextNodeId) setSelectedNodeId(nextNodeId);
        return next;
      });
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion, schematic.steps]);

  const nodeMap = useMemo(() => {
    const map = {};
    for (const n of schematic.nodes) map[n.id] = n;
    return map;
  }, [schematic.nodes]);

  const currentStep = schematic.steps[stepIndex] || schematic.steps[0];
  const activeEdgeIndex = currentStep?.edgeIndex ?? -1;
  const inspectedNode =
    nodeMap[selectedNodeId] || nodeMap[currentStep?.nodeId] || schematic.nodes[0];

  const handleStep = (delta) => {
    setIsPlaying(false);
    setStepIndex((prev) => {
      const next = (prev + delta + schematic.steps.length) % schematic.steps.length;
      const nextNodeId = schematic.steps[next]?.nodeId;
      if (nextNodeId) setSelectedNodeId(nextNodeId);
      return next;
    });
  };

  const handleNodeSelect = (nodeId) => {
    setSelectedNodeId(nodeId);
    const matchedIdx = schematic.steps.findIndex((s) => s.nodeId === nodeId);
    if (matchedIdx !== -1) {
      setStepIndex(matchedIdx);
    }
  };

  const handleReset = () => {
    setStepIndex(0);
    setSelectedNodeId(schematic.steps[0]?.nodeId || schematic.nodes[0]?.id);
    setIsPlaying(!prefersReducedMotion);
  };

  return (
    <div className="border border-[#D6D3C9] bg-[#F4F3EE]">
      {/* Schematic Header + Playback Controls */}
      <div className="px-4 py-3 bg-[#FAF9F5] border-b border-[#D6D3C9] flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7A776E]">
            2.5D INTERACTIVE ARCHITECTURE SCHEMATIC
          </div>
          <div className="font-mono text-xs font-semibold text-[#141413] truncate">
            {schematic.title}
          </div>
        </div>

        <div className="flex items-center gap-1.5 font-mono text-xs">
          <span className="px-2 py-1 bg-[#ECEAE2] border border-[#D6D3C9] text-[#141413] text-[11px]">
            STEP {String(stepIndex + 1).padStart(2, '0')} /{' '}
            {String(schematic.steps.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            aria-label={isPlaying ? 'Pause schematic playback' : 'Play schematic playback'}
            className="tactile-press inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#141413] text-[#FAF9F5] hover:bg-[#E84A1A] text-[11px] font-medium"
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span>PAUSE</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span>PLAY</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous step"
            title="Previous step"
            className="tactile-press p-1.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413]"
          >
            <SkipBack className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next step"
            title="Next step"
            className="tactile-press p-1.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413]"
          >
            <SkipForward className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset schematic"
            title="Reset"
            className="tactile-press p-1.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Live Step Caption Bar */}
      <div className="px-4 py-2.5 bg-[#ECEAE2]/70 border-b border-[#D6D3C9] flex items-center gap-2.5 text-xs">
        <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 bg-[#E84A1A] text-[#FAF9F5] shrink-0">
          SIGNAL
        </span>
        <span className="text-[#141413] font-medium leading-snug">
          {currentStep?.caption}
        </span>
      </div>

      {/* 2.5D Layered SVG Canvas */}
      <div className="p-3 sm:p-4 overflow-x-auto blueprint-grid">
        <svg
          viewBox={schematic.viewBox}
          className="w-full min-w-[640px] h-auto block select-none overflow-visible"
          role="img"
          aria-label={`Interactive 2.5D architecture schematic: ${schematic.title}`}
        >
          <defs>
            <marker
              id={`arrow-idle-${projectId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#7A776E" />
            </marker>
            <marker
              id={`arrow-active-${projectId}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#E84A1A" />
            </marker>
          </defs>

          {/* Signal Edges */}
          {schematic.edges.map((edge, idx) => {
            const fromNode = nodeMap[edge.from];
            const toNode = nodeMap[edge.to];
            if (!fromNode || !toNode) return null;
            const geom = buildEdgePath(fromNode, toNode);
            const isActive = idx === activeEdgeIndex;
            const pathId = `edge-${projectId}-${idx}`;

            return (
              <g key={pathId}>
                <path
                  id={pathId}
                  d={geom.d}
                  fill="none"
                  stroke={isActive ? '#E84A1A' : '#9E9A8E'}
                  strokeWidth={isActive ? 2.25 : 1.25}
                  strokeDasharray={edge.style === 'dashed' ? '5 4' : undefined}
                  markerEnd={`url(#${isActive ? `arrow-active-${projectId}` : `arrow-idle-${projectId}`})`}
                />

                {/* Animated Signal Packet along active edge */}
                {isActive && !prefersReducedMotion && (
                  <circle r="4.5" fill="#E84A1A" stroke="#FAF9F5" strokeWidth="1.5">
                    <animateMotion
                      dur="1.35s"
                      repeatCount="indefinite"
                      path={geom.d}
                    />
                  </circle>
                )}

                {edge.label && (
                  <text
                    x={geom.lx}
                    y={geom.ly}
                    textAnchor="middle"
                    fill={isActive ? '#E84A1A' : '#57554E'}
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={isActive ? '700' : '500'}
                  >
                    {edge.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* 2.5D Extruded Isometric-Style Node Blocks */}
          {schematic.nodes.map((node) => {
            const isSelected = inspectedNode?.id === node.id;
            const isCurrentStep = currentStep?.nodeId === node.id;
            const style = STATUS_STYLES[node.status] || STATUS_STYLES.process;
            const liftOffset = isSelected ? -4 : isCurrentStep ? -2 : 0;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => {
                  setIsPlaying(false);
                  handleNodeSelect(node.id);
                }}
                onMouseEnter={() => setSelectedNodeId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setIsPlaying(false);
                    handleNodeSelect(node.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.sublabel}`}
                className="cursor-pointer focus:outline-none"
              >
                {/* Ground Shadow Plane */}
                <rect
                  x={DEPTH + 2}
                  y={DEPTH + 3}
                  width={NODE_W}
                  height={NODE_H}
                  fill="rgba(20, 20, 19, 0.09)"
                />

                {/* Lifted 2.5D Block Group */}
                <g transform={`translate(0, ${liftOffset})`}>
                  {/* Right 3D Extrusion Facet */}
                  <polygon
                    points={`${NODE_W},0 ${NODE_W + DEPTH},${DEPTH} ${NODE_W + DEPTH},${NODE_H + DEPTH} ${NODE_W},${NODE_H}`}
                    fill={isSelected ? '#E84A1A' : style.bevel}
                    stroke={isSelected ? '#141413' : style.stroke}
                    strokeWidth="1"
                  />

                  {/* Bottom 3D Extrusion Facet */}
                  <polygon
                    points={`0,${NODE_H} ${NODE_W},${NODE_H} ${NODE_W + DEPTH},${NODE_H + DEPTH} ${DEPTH},${NODE_H + DEPTH}`}
                    fill={isSelected ? '#2C2B29' : '#CFCBC0'}
                    stroke={isSelected ? '#141413' : style.stroke}
                    strokeWidth="1"
                  />

                  {/* Active Selection Registration Frame */}
                  {(isSelected || isCurrentStep) && (
                    <rect
                      x="-4"
                      y="-4"
                      width={NODE_W + 8}
                      height={NODE_H + 8}
                      fill="none"
                      stroke="#E84A1A"
                      strokeWidth="1.4"
                      strokeDasharray={isSelected ? undefined : '3 2'}
                    />
                  )}

                  {/* Top Component Face */}
                  <rect
                    width={NODE_W}
                    height={NODE_H}
                    fill={isSelected ? '#141413' : '#FAF9F5'}
                    stroke={isSelected ? '#141413' : style.stroke}
                    strokeWidth={isSelected ? 1.6 : 1.2}
                  />

                  {/* Status Accent Strip */}
                  <rect
                    x="0"
                    y="0"
                    width={NODE_W}
                    height="4"
                    fill={isSelected || isCurrentStep ? '#E84A1A' : style.badge}
                  />

                  {/* Component Label */}
                  <text
                    x="10"
                    y="27"
                    fill={isSelected ? '#FAF9F5' : '#141413'}
                    fontSize="11"
                    fontFamily="Space Grotesk, Inter, sans-serif"
                    fontWeight="700"
                  >
                    {node.label}
                  </text>

                  {/* Component Sublabel */}
                  <text
                    x="10"
                    y="44"
                    fill={isSelected ? '#D6D3C9' : '#57554E'}
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.sublabel}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Slide-Down Animated Node Inspector Panel */}
      <div className="bg-[#FAF9F5] border-t border-[#D6D3C9] overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {inspectedNode && (
            <motion.div
              key={inspectedNode.id}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#D6D3C9]">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 bg-[#141413] text-[#FAF9F5]">
                    NODE INSPECTOR
                  </span>
                  <span className="font-display text-sm font-bold text-[#141413]">
                    {inspectedNode.label}
                  </span>
                  <span className="font-mono text-xs text-[#7A776E]">
                    ({inspectedNode.sublabel})
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#57554E]">
                  <FileCode2 className="w-3.5 h-3.5 text-[#E84A1A]" aria-hidden="true" />
                  <span>{inspectedNode.repoPath}</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#7A776E] mb-1">
                    COMPONENT ROLE
                  </div>
                  <p className="text-[#141413] leading-relaxed">{inspectedNode.role}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#7A776E] mb-1">
                    TECH STACK
                  </div>
                  <p className="font-mono text-[#141413] leading-relaxed">{inspectedNode.tech}</p>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#7A776E] mb-1">
                    WHY IT IS IN THE ARCHITECTURE
                  </div>
                  <p className="text-[#57554E] leading-relaxed">{inspectedNode.why}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
