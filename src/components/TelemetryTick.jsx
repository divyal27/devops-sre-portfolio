import React, { useState, useEffect } from 'react';

function formatPuneTime(date) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toTimeString().slice(0, 8);
  }
}

/**
 * Restrained Swiss Blueprint monospace telemetry clock tick (IST UTC+5:30).
 */
export function HeroTelemetryTick() {
  const [timeStr, setTimeStr] = useState(() => formatPuneTime(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeStr(formatPuneTime(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#57554E] tabular-nums">
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 bg-[#E84A1A] inline-block"
      />
      <span>IST {timeStr}</span>
      <span className="text-[#D6D3C9]">/</span>
      <span className="text-[#141413] font-medium">10 VERIFIED SYSTEMS</span>
    </span>
  );
}

/**
 * Smooth monospace numeric counter for simulated telemetry values (e.g. p95 latency ms).
 */
export function SimulatedMetricCounter({ targetValue, suffix = 'ms', decimals = 0 }) {
  const [display, setDisplay] = useState(targetValue);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setDisplay(targetValue);
      return undefined;
    }

    let rafId = 0;
    const startVal = display;
    const diff = targetValue - startVal;
    if (Math.abs(diff) < 0.01) {
      setDisplay(targetValue);
      return undefined;
    }

    const duration = 360;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(startVal + diff * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [targetValue]);

  const formatted =
    decimals > 0
      ? display.toFixed(decimals)
      : Math.round(display).toLocaleString('en-US');

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}
