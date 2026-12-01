import { motion } from 'motion/react';
import {
  LayoutGrid, Briefcase, Users, FileText, Calendar,
  ClipboardList, BarChart2, Settings, LogOut,
  type LucideIcon
} from 'lucide-react';
import { NAV_ITEMS, type NavItem } from '../data';

const ICON_MAP: Record<string, LucideIcon> = {
  grid: LayoutGrid,
  briefcase: Briefcase,
  users: Users,
  'file-text': FileText,
  calendar: Calendar,
  clipboard: ClipboardList,
  'bar-chart': BarChart2,
  settings: Settings,
};

interface SidebarProps {
  activeNav: string;
  onNavChange: (id: string) => void;
}

const sidebarVariants = {
  hidden: { x: -240, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 260, damping: 28, staggerChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { x: -20, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } },
};

function NavItemRow({ item, isActive, onClick }: { item: NavItem; isActive: boolean; onClick: () => void }) {
  const Icon = ICON_MAP[item.icon] ?? LayoutGrid;
  return (
    <motion.button
      variants={itemVariants}
      onClick={onClick}
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: 'flex', alignItems: 'center', gap: 10, width: '100%',
        padding: '10px 14px', borderRadius: 10, cursor: 'pointer', border: 'none',
        background: isActive ? 'rgba(79,142,247,0.15)' : 'transparent',
        color: isActive ? '#4f8ef7' : '#94a3b8',
        fontFamily: 'inherit', fontSize: 14, fontWeight: isActive ? 600 : 400,
        position: 'relative', transition: 'color 0.2s, background 0.2s',
      }}
    >
      {isActive && (
        <motion.div
          layoutId="nav-pill"
          style={{
            position: 'absolute', left: 0, top: 4, bottom: 4,
            width: 3, borderRadius: '0 3px 3px 0', background: '#4f8ef7',
          }}
        />
      )}
      <Icon size={17} strokeWidth={isActive ? 2.2 : 1.8} />
      <span style={{ flex: 1, textAlign: 'left' }}>{item.label}</span>
      {item.badge ? (
        <span style={{
          background: '#4f8ef7', color: '#fff', borderRadius: 20,
          fontSize: 11, fontWeight: 700, padding: '1px 7px', minWidth: 20, textAlign: 'center',
        }}>
          {item.badge}
        </span>
      ) : null}
    </motion.button>
  );
}

export default function Sidebar({ activeNav, onNavChange }: SidebarProps) {
  return (
    <motion.aside
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      style={{
        width: 240, minHeight: '100vh', background: '#1a1d27',
        borderRight: '1px solid #2d3148', display: 'flex', flexDirection: 'column',
        padding: '24px 12px', flexShrink: 0,
      }}
    >
      {/* Logo */}
      <motion.div
        variants={itemVariants}
        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 6px', marginBottom: 36 }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 10, background: '#ffffff',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 2, overflow: 'hidden',
        }}>
          <img src="/favicon.png" alt="TradieFlow logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#f1f5f9', letterSpacing: '-0.3px' }}>TradieFlow</div>
          <div style={{ fontSize: 10, color: '#64748b', fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Business</div>
        </div>
      </motion.div>

      {/* Nav */}
      <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {NAV_ITEMS.map((item) => (
          <NavItemRow
            key={item.id}
            item={item}
            isActive={activeNav === item.id}
            onClick={() => onNavChange(item.id)}
          />
        ))}
      </nav>

      {/* Profile */}
      <motion.div
        variants={itemVariants}
        style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '12px 10px',
          borderTop: '1px solid #2d3148', marginTop: 16,
        }}
      >
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: 'linear-gradient(135deg,#4f8ef7,#a855f7)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 13, fontWeight: 700, color: '#fff', flexShrink: 0,
        }}>
          MJ
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            Mike Johnson
          </div>
          <div style={{ fontSize: 11, color: '#64748b' }}>Sole Trader</div>
        </div>
        <button style={{ color: '#64748b', display: 'flex', padding: 4, borderRadius: 6 }}>
          <LogOut size={15} />
        </button>
      </motion.div>
    </motion.aside>
  );
}
