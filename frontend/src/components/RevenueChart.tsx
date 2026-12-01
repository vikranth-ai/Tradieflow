import { motion } from 'motion/react';
import { REVENUE } from '../data';

const MAX_REV = Math.max(...REVENUE.map((r) => r.revenue));
const CHART_H = 160;

export default function RevenueChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, type: 'spring', stiffness: 200, damping: 22 }}
      style={{
        background: '#1e2130', borderRadius: 16, padding: '22px 24px',
        border: '1px solid #2d3148', flex: 1,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Revenue Overview</div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>Last 6 months</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {(['Revenue', 'Jobs'] as const).map((label, i) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: '#94a3b8' }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: i === 0 ? '#4f8ef7' : '#a855f7' }} />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* SVG chart */}
      <svg width="100%" height={CHART_H + 32} viewBox={`0 0 ${REVENUE.length * 80} ${CHART_H + 32}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="rev-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4f8ef7" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#4f8ef7" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Area fill */}
        <motion.path
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          fill="url(#rev-grad)"
          d={`
            M ${REVENUE.map((r, i) => `${i * 80 + 40},${CHART_H - (r.revenue / MAX_REV) * CHART_H}`).join(' L ')}
            L ${(REVENUE.length - 1) * 80 + 40},${CHART_H} L 40,${CHART_H} Z
          `}
        />

        {/* Line */}
        <motion.polyline
          initial={{ pathLength: 0, opacity: 0 } as any}
          animate={{ pathLength: 1, opacity: 1 } as any}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          fill="none"
          stroke="#4f8ef7"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={REVENUE.map((r, i) => `${i * 80 + 40},${CHART_H - (r.revenue / MAX_REV) * CHART_H}`).join(' ')}
        />

        {/* Data points + labels */}
        {REVENUE.map((r, i) => (
          <g key={r.month}>
            <motion.circle
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.7 + i * 0.07, type: 'spring', stiffness: 300 }}
              cx={i * 80 + 40}
              cy={CHART_H - (r.revenue / MAX_REV) * CHART_H}
              r="5"
              fill="#1e2130"
              stroke="#4f8ef7"
              strokeWidth="2.5"
            />
            {/* Month label */}
            <text
              x={i * 80 + 40}
              y={CHART_H + 22}
              textAnchor="middle"
              fontSize="11"
              fill="#64748b"
              fontFamily="var(--font-body)"
            >
              {r.month}
            </text>
            {/* Value label on hover — static for now */}
            <text
              x={i * 80 + 40}
              y={CHART_H - (r.revenue / MAX_REV) * CHART_H - 12}
              textAnchor="middle"
              fontSize="10"
              fill="#94a3b8"
              fontFamily="var(--font-body)"
            >
              ${(r.revenue / 1000).toFixed(0)}k
            </text>
          </g>
        ))}

        {/* Grid lines */}
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1="0"
            y1={CHART_H - t * CHART_H}
            x2={REVENUE.length * 80}
            y2={CHART_H - t * CHART_H}
            stroke="#2d3148"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        ))}
      </svg>
    </motion.div>
  );
}
