import { motion } from 'motion/react';
import { Search, Bell, Plus } from 'lucide-react';

interface HeaderProps {
  activeNav: string;
}

const NAV_TITLES: Record<string, string> = {
  dashboard: 'Dashboard',
  jobs: 'Jobs',
  clients: 'Clients',
  invoices: 'Invoices',
  schedule: 'Schedule',
  quotes: 'Quotes',
  reports: 'Reports',
  settings: 'Settings',
};

export default function Header({ activeNav }: HeaderProps) {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.1 }}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 32px', borderBottom: '1px solid #2d3148',
        background: '#1a1d27', flexShrink: 0,
      }}
    >
      <div>
        <div style={{ fontSize: 20, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.3px' }}>
          {NAV_TITLES[activeNav] ?? 'Dashboard'}
        </div>
        <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>
          {greeting}, Mike 👋 — {now.toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Search */}
        <motion.div
          whileFocus={{ boxShadow: '0 0 0 2px #4f8ef766' }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#1e2130', border: '1px solid #2d3148', borderRadius: 10,
            padding: '8px 14px', width: 220,
          }}
        >
          <Search size={14} color="#64748b" />
          <input
            placeholder="Search jobs, clients…"
            style={{
              background: 'none', border: 'none', outline: 'none',
              color: '#f1f5f9', fontSize: 13, width: '100%', fontFamily: 'inherit',
            }}
          />
        </motion.div>

        {/* Notifications */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          style={{
            position: 'relative', width: 38, height: 38, borderRadius: 10,
            background: '#1e2130', border: '1px solid #2d3148',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}
        >
          <Bell size={16} color="#94a3b8" />
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 400 }}
            style={{
              position: 'absolute', top: 7, right: 7, width: 8, height: 8,
              background: '#ef4444', borderRadius: '50%', border: '2px solid #1a1d27',
            }}
          />
        </motion.button>

        {/* New Job CTA */}
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: '0 4px 20px #4f8ef740' }}
          whileTap={{ scale: 0.96 }}
          style={{
            display: 'flex', alignItems: 'center', gap: 7,
            background: 'linear-gradient(135deg, #4f8ef7, #6b6ef7)',
            color: '#fff', border: 'none', borderRadius: 10,
            padding: '9px 18px', fontSize: 13, fontWeight: 600,
            cursor: 'pointer', fontFamily: 'inherit',
          }}
        >
          <Plus size={15} />
          New Job
        </motion.button>
      </div>
    </motion.header>
  );
}
