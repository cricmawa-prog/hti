"use client";
import { useEffect, useRef, useState } from "react";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  prefix?: string;
}

const STATS: StatItem[] = [
  { target: 2000, suffix: "+", label: "Students Trained" },
  { target: 4.9, suffix: "★", label: "Justdial Rating", prefix: "" },
  { target: 9, suffix: "+", label: "Years Experience" },
  { target: 150, suffix: "+", label: "Verified Reviews" },
];

function Counter({ target, suffix, prefix = "", label }: StatItem) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const isDecimal = target % 1 !== 0;
          const duration = 2000;
          const start = performance.now();
          const update = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * target;
            setValue(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
            if (progress < 1) requestAnimationFrame(update);
            else setValue(target);
          };
          requestAnimationFrame(update);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const display = target % 1 !== 0 ? value.toFixed(1) : value.toString();

  return (
    <div className="stat-card" ref={ref}>
      <div className="stat-number">
        {prefix}{display}{suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function StatCounters() {
  return (
    <div className="stats-grid">
      {STATS.map((s) => (
        <Counter key={s.label} {...s} />
      ))}
    </div>
  );
}
