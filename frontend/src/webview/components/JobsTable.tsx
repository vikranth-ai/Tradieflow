import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Clock } from 'lucide-react';
import { JOBS, type Job } from '../data';

const STATUS_CONFIG: Record<Job['status'], { label: string; color: string; bg: string }> = {
  completed: { label: 'Completed', color: '#22c55e', bg: '#22c55e18' },
  'in-progress': { label: 'In Progress', color: '#4f8ef7', bg: '#4f8ef718' },
  scheduled: { label: 'Scheduled', color: '#a855f7', bg: '#a855f718' },
  overdue: { label: 'Overdue', color: '#ef4444', bg: '#ef444418' },
};

const rowVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.4 + i * 0.07, type: 'spring', stiffness: 260, damping: 24 },
  }),
  exit: { opacity: 0, x: 16, transition: { duration: 0.2 } },
};

function AvatarBubble({ initials, color }: { initials: string; color: string }) {
  return (
    <div style={{
      width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
      background: `${color}33`, border: `1.5px solid ${color}55`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: 12, fontWeight: 700, color,
    }}>
      {initials}
    </div>
  );
}

export default function JobsTable() {
  const statusColors = ['#4f8ef7', '#22c55e', '#a855f7', '#f59e0b', '#ef4444'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.42, type: 'spring', stiffness: 200, damping: 22 }}
      style={{
        background: '#1e2130', borderRadius: 16, padding: '22px 24px',
        border: '1px solid #2d3148', flex: 1.4,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>Recent Jobs</div>
          <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{JOBS.length} jobs total</div>
        </div>
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          style={{
            fontSize: 12, fontWeight: 600, color: '#4f8ef7', background: '#4f8ef718',
            border: '1px solid #4f8ef733', borderRadius: 8, padding: '6px 14px', cursor: 'pointer',
          }}
        >
          View All
        </motion.button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <AnimatePresence>
          {JOBS.map((job, i) => {
            const cfg = STATUS_CONFIG[job.status];
            const avatarColor = statusColors[i % statusColors.length];
            return (
              <motion.div
                key={job.id}
                custom={i}
                variants={rowVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ background: '#252840', x: 2 }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '11px 10px', borderRadius: 10, cursor: 'pointer',
                  transition: 'background 0.15s',
                }}
              >
                <AvatarBubble initials={job.avatar} color={avatarColor} />

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', marginBottom: 3 }}>
                    {job.client}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: '#64748b' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                      <MapPin size={10} /> {job.location}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: 'center', minWidth: 90 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: '#94a3b8' }}>{job.type}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: '#64748b', marginTop: 2, justifyContent: 'center' }}>
                    <Clock size={10} /> {job.date}
                  </div>
                </div>

                <div style={{ minWidth: 72, textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>
                    ${job.amount.toLocaleString()}
                  </div>
                </div>

                <div style={{
                  minWidth: 90, textAlign: 'center',
                  background: cfg.bg, color: cfg.color,
                  borderRadius: 20, fontSize: 11, fontWeight: 600,
                  padding: '4px 10px',
                }}>
                  {cfg.label}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
