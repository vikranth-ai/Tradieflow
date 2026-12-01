// Shared data types for TradieFlow Dashboard

export interface StatCard {
  id: string;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
  color: string;
  icon: string;
}

export interface Job {
  id: string;
  client: string;
  type: string;
  status: 'completed' | 'in-progress' | 'scheduled' | 'overdue';
  date: string;
  amount: number;
  location: string;
  avatar: string;
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  jobs: number;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
}

export const STATS: StatCard[] = [
  { id: 'revenue', label: 'Monthly Revenue', value: '$24,850', change: 12.5, changeLabel: 'vs last month', color: '#4f8ef7', icon: 'dollar' },
  { id: 'jobs', label: 'Active Jobs', value: '38', change: 8.2, changeLabel: 'vs last month', color: '#22c55e', icon: 'wrench' },
  { id: 'clients', label: 'Total Clients', value: '142', change: 5.1, changeLabel: 'vs last month', color: '#a855f7', icon: 'users' },
  { id: 'pending', label: 'Pending Invoices', value: '$6,320', change: -3.4, changeLabel: 'vs last month', color: '#f59e0b', icon: 'file' },
];

export const JOBS: Job[] = [
  { id: 'j1', client: 'Sarah Mitchell', type: 'Plumbing Repair', status: 'in-progress', date: 'Today, 9:00 AM', amount: 320, location: '14 Oak St, Brisbane', avatar: 'SM' },
  { id: 'j2', client: 'James Kowalski', type: 'Electrical Install', status: 'scheduled', date: 'Today, 2:00 PM', amount: 850, location: '7 Palm Ave, Gold Coast', avatar: 'JK' },
  { id: 'j3', client: 'Linda Tran', type: 'Roof Inspection', status: 'completed', date: 'Yesterday', amount: 180, location: '32 River Rd, Ipswich', avatar: 'LT' },
  { id: 'j4', client: 'Connor Bell', type: 'AC Service', status: 'overdue', date: '2 days ago', amount: 460, location: '5 Creek Ln, Toowoomba', avatar: 'CB' },
  { id: 'j5', client: 'Priya Sharma', type: 'Tiling — Bathroom', status: 'completed', date: 'Nov 27', amount: 1240, location: '19 Maple St, Sunshine Coast', avatar: 'PS' },
  { id: 'j6', client: 'Tom Nguyen', type: 'Fence Install', status: 'scheduled', date: 'Dec 2', amount: 2100, location: '88 Bush Rd, Logan', avatar: 'TN' },
];

export const REVENUE: RevenuePoint[] = [
  { month: 'Jun', revenue: 18200, jobs: 28 },
  { month: 'Jul', revenue: 21500, jobs: 32 },
  { month: 'Aug', revenue: 19800, jobs: 29 },
  { month: 'Sep', revenue: 23100, jobs: 35 },
  { month: 'Oct', revenue: 22050, jobs: 33 },
  { month: 'Nov', revenue: 24850, jobs: 38 },
];

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'grid' },
  { id: 'jobs', label: 'Jobs', icon: 'briefcase', badge: 4 },
  { id: 'clients', label: 'Clients', icon: 'users' },
  { id: 'invoices', label: 'Invoices', icon: 'file-text', badge: 2 },
  { id: 'schedule', label: 'Schedule', icon: 'calendar' },
  { id: 'quotes', label: 'Quotes', icon: 'clipboard' },
  { id: 'reports', label: 'Reports', icon: 'bar-chart' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];
