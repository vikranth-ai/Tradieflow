import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, DollarSign, Wrench, Users, FileText, type LucideIcon } from 'lucide-react';
import type { StatCard } from '../data';

const ICON_MAP: Record<string, LucideIcon> = {
  dollar: DollarSign,
  wrench: Wrench,
  users: Users,
  file: FileText,
};

interface StatCardProps {
  stat: StatCard;
  index: number;
}

const cardVariants = {
  hidden: { y: 32, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 240, damping: 22, delay: i * 0.08 },
  }),
};

export default function StatCardComponent({ stat, index }: StatCardProps) {
  const Icon = ICON_MAP[stat.icon] ?? DollarSign;
  const isPositive = stat.change >= 0;

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -4, transition: { type: 'spring', stiffness: 400, damping: 20 } }}
      style={{
        background: '#1e2130', borderRadius: 16, padding: '20px 22px',
        border: '1px solid #2d3148', cursor: 'default', flex: 1, minWidth: 180,
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Glow blob */}
      <div style={{
        position: 'absolute', top: -30, right: -30, width: 100, height: 100,
        borderRadius: '50%', background: stat.color, opacity: 0.08, filter: 'blur(30px)',
        pointerEvents: 'none',
      }} />

      {/* Header row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 10, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          background: `${stat.color}22`,
        }}>
          <Icon size={18} color={stat.color} />
        </div>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600,
          color: isPositive ? '#22c55e' : '#ef4444',
        }}>
          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {isPositive ? '+' : ''}{stat.change}%
        </div>
      </div>

      {/* Value */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: index * 0.08 + 0.3, type: 'spring', stiffness: 200 }}
        style={{ fontSize: 26, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.5px', marginBottom: 4 }}
      >
        {stat.value}
      </motion.div>

      <div style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>{stat.label}</div>
      <div style={{ fontSize: 11, color: '#475569', marginTop: 2 }}>{stat.changeLabel}</div>

      {/* Bottom accent bar */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: index * 0.08 + 0.5, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 3,
          background: `linear-gradient(90deg, ${stat.color}, transparent)`,
          transformOrigin: 'left',
        }}
      />
    </motion.div>
  );
}
