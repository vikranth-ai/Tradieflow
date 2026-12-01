import { motion } from 'motion/react';
import { REVENUE, JOBS } from '../data';

const donutData = [
  { label: 'Completed', value: 42, color: '#22c55e' },
  { label: 'In Progress', value: 28, color: '#4f8ef7' },
  { label: 'Scheduled', value: 20, color: '#a855f7' },
  { label: 'Overdue', value: 10, color: '#ef4444' },
];

const total = donutData.reduce((s, d) => s + d.value, 0);
const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function DonutChart() {
  let offset = 0;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{ position: 'relative', width: 120, height: 120 }}>
        <svg width="120" height="120" viewBox="0 0 120 120">
          {donutData.map((seg, i) => {
            const dash = (seg.value / total) * CIRCUMFERENCE;
            const gap = CIRCUMFERENCE - dash;
            const rotation = (offset / total) * 360 - 90;
            offset += seg.value;
            return (
              <motion.circle
                key={seg.label}
                cx="60" cy="60" r={RADIUS}
                fill="none"
                stroke={seg.color}
                strokeWidth="14"
                strokeDasharray={`${dash} ${gap}`}
                strokeDashoffset={0}
                transform={`rotate(${rotation} 60 60)`}
                initial={{ strokeDasharray: `0 ${CIRCUMFERENCE}` }}
                animate={{ strokeDasharray: `${dash} ${gap}` }}
                transition={{ delay: 0.6 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9' }}>{JOBS.length}</div>
          <div style={{ fontSize: 10, color: '#64748b' }}>jobs</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
        {donutData.map((seg) => (
          <div key={seg.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: seg.color, flexShrink: 0 }} />
              <span style={{ fontSize: 12, color: '#94a3b8' }}>{seg.label}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#f1f5f9' }}>{seg.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TopMetric({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div style={{ padding: '12px 0', borderBottom: '1px solid #2d3148' }}>
      <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 800, color: '#f1f5f9' }}>{value}</div>
      <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{sub}</div>
    </div>
  );
}

export default function SidePanel() {
  const totalRevenue = REVENUE.reduce((s, r) => s + r.revenue, 0);
  const avgJob = Math.round(totalRevenue / REVENUE.reduce((s, r) => s + r.jobs, 0));

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.38, type: 'spring', stiffness: 200, damping: 22 }}
      style={{
        width: 240, flexShrink: 0, background: '#1e2130',
        borderRadius: 16, padding: '22px 20px',
        border: '1px solid #2d3148', display: 'flex', flexDirection: 'column', gap: 20,
        alignSelf: 'flex-start',
      }}
    >
      <div>
        <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9', marginBottom: 16 }}>Job Status</div>
        <DonutChart />
      </div>

      <div style={{ borderTop: '1px solid #2d3148', paddingTop: 16 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>Quick Stats</div>
        <TopMetric label="6-month revenue" value={`$${(totalRevenue / 1000).toFixed(0)}k`} sub="Jun – Nov 2026" />
        <TopMetric label="Avg job value" value={`$${avgJob}`} sub="per completed job" />
        <div style={{ padding: '12px 0' }}>
          <div style={{ fontSize: 11, color: '#64748b', marginBottom: 4, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.4px' }}>Top Service</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#f1f5f9' }}>Electrical Install</div>
          <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>32% of revenue</div>
        </div>
      </div>
    </motion.div>
  );
}
