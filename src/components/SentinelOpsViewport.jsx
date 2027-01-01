import React, { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  RotateCcw,
  Box,
  Layers,
  AlertTriangle,
  CheckCircle2,
  FileCode2,
} from 'lucide-react';
import { EASE_OUT } from '../utils/motion';
import { SimulatedMetricCounter } from './TelemetryTick';

// Code-split Three.js bundle so it ONLY downloads when SentinelOps 3D view is opened
const SentinelOps3DViewer = lazy(() => import('./SentinelOps3DViewer'));

const INCIDENT_PHASES = [
  {
    step: '01',
    time: 'T+00s',
    title: 'High Latency Spike',
    nodeId: 'k8s',
    p95Num: 1420,
    availNum: 93.6,
    budget: 'Burning (14x)',
    statusTone: 'gate',
    caption:
      'Simulated fault injected on FastAPI /incidents endpoint — p95 latency spikes to 1,420ms (breaching <500ms SLO).',
  },
  {
    step: '02',
    time: 'T+18s',
    title: 'Prometheus Alert Fires',
    nodeId: 'obs',
    p95Num: 1380,
    availNum: 94.1,
    budget: 'Alert Firing',
    statusTone: 'alert',
    caption:
      'Prometheus detects SLO breach and routes HighLatencySLO alert through Alertmanager; Loki correlates error JSON logs.',
  },
  {
    step: '03',
    time: 'T+42s',
    title: 'Argo CD git revert Rollback',
    nodeId: 'argocd',
    p95Num: 490,
    availNum: 98.4,
    budget: 'Rolling Back',
    statusTone: 'orange',
    caption:
      'Operator runs git revert on helm/sentinelops; Argo CD reconciles the previous immutable sha- image from GHCR onto kind.',
  },
  {
    step: '04',
    time: 'T+68s',
    title: 'Service Recovered (SLO Met)',
    nodeId: 'k8s',
    p95Num: 118,
    availNum: 99.8,
    budget: '214m / 216m',
    statusTone: 'healthy',
    caption:
      'FastAPI /health and /ready probes pass; p95 latency stabilizes at 118ms (<500ms SLO) and Alertmanager resolves.',
  },
];

const NORMAL_TELEMETRY = {
  p95Num: 112,
  availNum: 99.9,
  budget: '216m / 216m',
  caption:
    'Normal steady-state flow: Git push -> 4-layer DevSecOps CI -> GHCR sha- image -> Argo CD sync -> kind pods -> Prometheus/Loki/Grafana.',
};

const NODE_W = 136;
const NODE_H = 58;
const DEPTH = 6;

const FALLBACK_STATUS = {
  source: { stroke: '#141413', badge: '#141413', bevel: '#D6D3C9' },
  process: { stroke: '#57554E', badge: '#57554E', bevel: '#DFDDD4' },
  gate: { stroke: '#B91C1C', badge: '#B91C1C', bevel: '#E7D5D2' },
  healthy: { stroke: '#1D6F42', badge: '#1D6F42', bevel: '#D3E2D9' },
  alert: { stroke: '#B45309', badge: '#B45309', bevel: '#E9DFD1' },
};

function SentinelOps2DFallback({
  nodes,
  edges,
  selectedNodeId,
  onSelectNode,
  mode,
  incidentPhase,
  prefersReducedMotion,
}) {
  const nodeMap = useMemo(() => {
    const map = {};
    nodes.forEach((n) => {
      map[n.id] = n;
    });
    return map;
  }, [nodes]);

  const buildPath = (from, to) => {
    const fx = from.pos2D.x + NODE_W / 2;
    const fy = from.pos2D.y + NODE_H / 2;
    const tx = to.pos2D.x + NODE_W / 2;
    const ty = to.pos2D.y + NODE_H / 2;
    const dx = tx - fx;
    const dy = ty - fy;
    let sx = fx;
    let sy = fy;
    let ex = tx;
    let ey = ty;
    if (Math.abs(dx) >= Math.abs(dy)) {
      sx = dx >= 0 ? from.pos2D.x + NODE_W + DEPTH : from.pos2D.x;
      ex = dx >= 0 ? to.pos2D.x : to.pos2D.x + NODE_W + DEPTH;
    } else {
      sy = dy >= 0 ? from.pos2D.y + NODE_H + DEPTH : from.pos2D.y;
      ey = dy >= 0 ? to.pos2D.y : to.pos2D.y + NODE_H + DEPTH;
    }
    const mx = (sx + ex) / 2;
    const my = (sy + ey) / 2;
    if (Math.abs(dy) < 12 || Math.abs(dx) < 12) {
      return { d: `M ${sx} ${sy} L ${ex} ${ey}`, lx: mx, ly: sy - 9 };
    }
    return {
      d: `M ${sx} ${sy} C ${mx} ${sy}, ${mx} ${ey}, ${ex} ${ey}`,
      lx: mx,
      ly: my - 8,
    };
  };

  return (
    <div className="p-3 sm:p-4 overflow-x-auto blueprint-grid bg-[#F4F3EE]">
      <svg
        viewBox="0 0 840 290"
        className="w-full min-w-[640px] h-auto block select-none overflow-visible"
        role="img"
        aria-label="SentinelOps 2D Isometric Architecture Fallback"
      >
        <defs>
          <marker
            id="sops-arrow-idle"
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
            id="sops-arrow-active"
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

        {edges.map((edge, idx) => {
          if (edge.incidentOnly && (mode !== 'incident' || (incidentPhase !== 1 && incidentPhase !== 2))) {
            return null;
          }
          const from = nodeMap[edge.from];
          const to = nodeMap[edge.to];
          if (!from || !to) return null;
          const geom = buildPath(from, to);
          const isHot =
            mode === 'normal' ||
            (edge.incidentOnly && (incidentPhase === 1 || incidentPhase === 2)) ||
            (incidentPhase === 1 && edge.from === 'k8s' && edge.to === 'obs') ||
            (incidentPhase === 2 && edge.from === 'argocd' && edge.to === 'k8s');

          return (
            <g key={`${edge.from}-${edge.to}-${idx}`}>
              <path
                d={geom.d}
                fill="none"
                stroke={isHot ? '#E84A1A' : '#9E9A8E'}
                strokeWidth={isHot ? 2 : 1.25}
                strokeDasharray={edge.style === 'dashed' ? '5 4' : undefined}
                markerEnd={`url(#${isHot ? 'sops-arrow-active' : 'sops-arrow-idle'})`}
              />
              {isHot && !prefersReducedMotion && (
                <circle r="4" fill="#E84A1A" stroke="#FAF9F5" strokeWidth="1.2">
                  <animateMotion dur="1.6s" repeatCount="indefinite" path={geom.d} />
                </circle>
              )}
              <text
                x={geom.lx}
                y={geom.ly}
                textAnchor="middle"
                fill={isHot ? '#E84A1A' : '#57554E'}
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
              >
                {edge.label}
              </text>
            </g>
          );
        })}

        {nodes.map((node) => {
          const isSel = selectedNodeId === node.id;
          let st = FALLBACK_STATUS[node.status] || FALLBACK_STATUS.process;
          let accentBar = st.badge;
          if (mode === 'incident') {
            if (incidentPhase === 0 && node.id === 'k8s') accentBar = '#B91C1C';
            if (incidentPhase === 1 && node.id === 'obs') accentBar = '#D97706';
            if (incidentPhase === 2 && node.id === 'argocd') accentBar = '#E84A1A';
            if (incidentPhase === 3 && (node.id === 'k8s' || node.id === 'obs')) accentBar = '#1D6F42';
          }

          return (
            <g
              key={node.id}
              transform={`translate(${node.pos2D.x}, ${node.pos2D.y})`}
              onClick={() => onSelectNode(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectNode(node.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${node.label}: ${node.sublabel}`}
              className="cursor-pointer focus:outline-none"
            >
              <rect
                x={DEPTH + 2}
                y={DEPTH + 2}
                width={NODE_W}
                height={NODE_H}
                fill="rgba(20,20,19,0.08)"
              />
              <g transform={isSel ? 'translate(0, -4)' : undefined}>
                <polygon
                  points={`${NODE_W},0 ${NODE_W + DEPTH},${DEPTH} ${NODE_W + DEPTH},${NODE_H + DEPTH} ${NODE_W},${NODE_H}`}
                  fill={isSel ? '#E84A1A' : st.bevel}
                  stroke="#141413"
                  strokeWidth="1"
                />
                <polygon
                  points={`0,${NODE_H} ${NODE_W},${NODE_H} ${NODE_W + DEPTH},${NODE_H + DEPTH} ${DEPTH},${NODE_H + DEPTH}`}
                  fill={isSel ? '#2C2B29' : '#CFCBC0'}
                  stroke="#141413"
                  strokeWidth="1"
                />
                <rect
                  width={NODE_W}
                  height={NODE_H}
                  fill={isSel ? '#141413' : '#FAF9F5'}
                  stroke={isSel ? '#141413' : st.stroke}
                  strokeWidth="1.3"
                />
                <rect x="0" y="0" width={NODE_W} height="4" fill={accentBar} />
                <text
                  x="10"
                  y="26"
                  fill={isSel ? '#FAF9F5' : '#141413'}
                  fontSize="11"
                  fontFamily="Space Grotesk, Inter, sans-serif"
                  fontWeight="700"
                >
                  {node.index} {node.shortLabel}
                </text>
                <text
                  x="10"
                  y="43"
                  fill={isSel ? '#D6D3C9' : '#57554E'}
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
  );
}

export default function SentinelOpsViewport({ architecture3D }) {
  const [mode, setMode] = useState('normal');
  const [incidentPhase, setIncidentPhase] = useState(0);
  const [selectedNodeId, setSelectedNodeId] = useState(architecture3D.nodes[0]?.id || 'git');
  const [viewType, setViewType] = useState(() => {
    if (typeof window === 'undefined') return '2d';
    return window.innerWidth < 640 ? '2d' : '3d';
  });
  const [webglFailed, setWebglFailed] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Auto-advance simulated incident lifecycle when Incident mode is active
  useEffect(() => {
    if (mode !== 'incident') return;
    setIncidentPhase(0);
    setSelectedNodeId(INCIDENT_PHASES[0].nodeId);
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setIncidentPhase((prev) => {
        const next = (prev + 1) % INCIDENT_PHASES.length;
        setSelectedNodeId(INCIDENT_PHASES[next].nodeId);
        return next;
      });
    }, 2800);
    return () => window.clearInterval(timer);
  }, [mode, prefersReducedMotion]);

  const inspectedNode = useMemo(
    () => architecture3D.nodes.find((n) => n.id === selectedNodeId) || architecture3D.nodes[0],
    [architecture3D.nodes, selectedNodeId]
  );

  const currentTelemetry =
    mode === 'incident' ? INCIDENT_PHASES[incidentPhase] : NORMAL_TELEMETRY;

  const effectiveView = webglFailed ? '2d' : viewType;

  return (
    <div className="border border-[#141413] bg-[#F4F3EE]">
      {/* Viewer Header with Mandatory Honesty Badge */}
      <div className="px-4 py-3 bg-[#FAF9F5] border-b border-[#D6D3C9] flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E84A1A]">
              SWISS CAD ARCHITECTURE VIEWPORT
            </span>
            <span className="px-2 py-0.5 bg-[#ECEAE2] border border-[#D6D3C9] font-mono text-[10px] font-semibold text-[#141413]">
              Simulated Telemetry — Local Cluster Not Exposed
            </span>
          </div>
          <div className="font-mono text-xs font-semibold text-[#141413]">
            {architecture3D.title}
          </div>
        </div>

        {/* View Mode + Reset View */}
        <div className="flex items-center gap-1.5 font-mono text-[11px]">
          {!webglFailed && (
            <div className="inline-flex border border-[#D6D3C9] bg-[#F4F3EE]">
              <button
                type="button"
                onClick={() => setViewType('3d')}
                aria-pressed={effectiveView === '3d'}
                className={`tactile-press inline-flex items-center gap-1 px-2.5 py-1.5 ${
                  effectiveView === '3d'
                    ? 'bg-[#141413] text-[#FAF9F5] font-semibold'
                    : 'text-[#57554E] hover:text-[#141413]'
                }`}
              >
                <Box className="w-3.5 h-3.5" aria-hidden="true" />
                <span>3D CAD</span>
              </button>
              <button
                type="button"
                onClick={() => setViewType('2d')}
                aria-pressed={effectiveView === '2d'}
                className={`tactile-press inline-flex items-center gap-1 px-2.5 py-1.5 border-l border-[#D6D3C9] ${
                  effectiveView === '2d'
                    ? 'bg-[#141413] text-[#FAF9F5] font-semibold'
                    : 'text-[#57554E] hover:text-[#141413]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>2D FALLBACK</span>
              </button>
            </div>
          )}

          {effectiveView === '3d' && (
            <button
              type="button"
              onClick={() => setResetTrigger((n) => n + 1)}
              className="tactile-press inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#FAF9F5] border border-[#D6D3C9] hover:border-[#141413] text-[#141413]"
              title="Reset 3D Orbit Camera"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>RESET VIEW</span>
            </button>
          )}
        </div>
      </div>

      {/* Mechanical Mode Toggle: Normal vs Simulated Incident */}
      <div className="px-4 py-2.5 bg-[#ECEAE2]/75 border-b border-[#D6D3C9] flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex border border-[#141413] bg-[#FAF9F5] font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode('normal')}
            aria-pressed={mode === 'normal'}
            className={`tactile-press inline-flex items-center gap-1.5 px-3 py-1.5 ${
              mode === 'normal'
                ? 'bg-[#1D6F42] text-[#FAF9F5] font-semibold'
                : 'text-[#141413] hover:bg-[#ECEAE2]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Normal</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('incident')}
            aria-pressed={mode === 'incident'}
            className={`tactile-press inline-flex items-center gap-1.5 px-3 py-1.5 border-l border-[#141413] ${
              mode === 'incident'
                ? 'bg-[#E84A1A] text-[#FAF9F5] font-semibold'
                : 'text-[#141413] hover:bg-[#ECEAE2]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Simulated Incident (High Latency / Rollback)</span>
          </button>
        </div>

        {/* Simulated Telemetry Metrics Readout with Live Monospace Counter */}
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
          <span className="px-2 py-0.5 bg-[#FAF9F5] border border-[#D6D3C9] text-[#141413]">
            p95:{' '}
            <strong>
              <SimulatedMetricCounter targetValue={currentTelemetry.p95Num} suffix="ms" />
            </strong>
          </span>
          <span className="px-2 py-0.5 bg-[#FAF9F5] border border-[#D6D3C9] text-[#141413]">
            Avail:{' '}
            <strong>
              <SimulatedMetricCounter targetValue={currentTelemetry.availNum} suffix="%" decimals={1} />
            </strong>
          </span>
          <span className="px-2 py-0.5 bg-[#FAF9F5] border border-[#D6D3C9] text-[#141413]">
            Budget: <strong>{currentTelemetry.budget}</strong>
          </span>
        </div>
      </div>

      {/* Simulated Incident Timeline Stepper (Visible in Incident Mode) */}
      <AnimatePresence initial={false}>
        {mode === 'incident' && (
          <motion.div
            key="incident-timeline"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="overflow-hidden border-b border-[#D6D3C9] bg-[#FAF9F5]"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D6D3C9] font-mono text-[11px]">
              {INCIDENT_PHASES.map((p, idx) => {
                const isActive = idx === incidentPhase;
                return (
                  <button
                    key={p.step}
                    type="button"
                    onClick={() => {
                      setIncidentPhase(idx);
                      setSelectedNodeId(p.nodeId);
                    }}
                    className={`p-2.5 text-left transition-colors ${
                      isActive
                        ? 'bg-[#141413] text-[#FAF9F5]'
                        : 'bg-[#FAF9F5] text-[#57554E] hover:bg-[#F4F3EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className={isActive ? 'text-[#E84A1A] font-bold' : 'text-[#7A776E]'}>
                        STAGE {p.step}
                      </span>
                      <span>{p.time}</span>
                    </div>
                    <div className="font-semibold truncate mt-0.5">{p.title}</div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Status Caption */}
      <div className="px-4 py-2 bg-[#F4F3EE] border-b border-[#D6D3C9] flex items-center gap-2.5 text-xs">
        <span
          className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 text-[#FAF9F5] shrink-0 ${
            mode === 'incident'
              ? incidentPhase === 3
                ? 'bg-[#1D6F42]'
                : 'bg-[#B91C1C]'
              : 'bg-[#141413]'
          }`}
        >
          {mode === 'incident' ? `DRILL ${INCIDENT_PHASES[incidentPhase].time}` : 'STEADY'}
        </span>
        <span className="text-[#141413] font-medium leading-snug">
          {currentTelemetry.caption}
        </span>
      </div>

      {/* Main 3D CAD Viewport OR 2D Isometric Fallback */}
      {effectiveView === '3d' ? (
        <Suspense
          fallback={
            <div className="w-full h-[360px] sm:h-[420px] bg-[#FAF9F5] blueprint-grid flex items-center justify-center font-mono text-xs text-[#57554E]">
              LOADING 3D SWISS CAD VIEWPORT...
            </div>
          }
        >
          <SentinelOps3DViewer
            nodes={architecture3D.nodes}
            edges={architecture3D.edges}
            selectedNodeId={selectedNodeId}
            onSelectNode={setSelectedNodeId}
            mode={mode}
            incidentPhase={incidentPhase}
            resetTrigger={resetTrigger}
            prefersReducedMotion={prefersReducedMotion}
            onWebGLUnavailable={() => setWebglFailed(true)}
          />
        </Suspense>
      ) : (
        <SentinelOps2DFallback
          nodes={architecture3D.nodes}
          edges={architecture3D.edges}
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
          mode={mode}
          incidentPhase={incidentPhase}
          prefersReducedMotion={prefersReducedMotion}
        />
      )}

      {/* Quick Node Selector Strip (Accessible Keyboard + Mobile) */}
      <div className="px-4 py-2 bg-[#ECEAE2]/60 border-t border-[#D6D3C9] flex items-center gap-1.5 overflow-x-auto no-scrollbar font-mono text-[11px]">
        <span className="text-[10px] text-[#7A776E] uppercase shrink-0 mr-1">
          NODES:
        </span>
        {architecture3D.nodes.map((node) => {
          const isSel = node.id === selectedNodeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className={`tactile-press px-2 py-1 border shrink-0 ${
                isSel
                  ? 'bg-[#141413] text-[#FAF9F5] border-[#141413] font-semibold'
                  : 'bg-[#FAF9F5] text-[#57554E] border-[#D6D3C9] hover:border-[#141413] hover:text-[#141413]'
              }`}
            >
              {node.index} {node.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Slide-Down Node Inspector Panel */}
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
                  <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 bg-[#E84A1A] text-[#FAF9F5]">
                    NODE {inspectedNode.index}
                  </span>
                  <span className="font-display text-sm font-bold text-[#141413]">
                    {inspectedNode.label}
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
                    ARCHITECTURAL RATIONALE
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
