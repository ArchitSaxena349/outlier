import React from 'react';
import { 
  LayoutDashboard, 
  BarChartBig, 
  AlertTriangle, 
  LineChart, 
  Settings, 
  HelpCircle,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  currentPage: string;
  onPageChange: (page: string) => void;
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  hasChildren?: boolean;
  onClick?: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, hasChildren, onClick }) => (
  <li>
    <button 
      onClick={onClick}
      className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${
        active 
          ? 'bg-blue-50 text-blue-700' 
          : 'text-slate-700 hover:bg-slate-100'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className={active ? 'text-blue-700' : 'text-slate-500'}>
          {icon}
        </span>
        <span className="font-medium">{label}</span>
      </div>
      {hasChildren && <ChevronRight size={16} className="text-slate-400" />}
    </button>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentPage, onPageChange }) => {
  return (
    <aside 
      className={`w-64 border-r border-slate-200 bg-white overflow-y-auto transition-all duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:opacity-0'
      } fixed lg:static h-[calc(100vh-64px)] z-20`}
    >
      <div className="p-5">
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Main</h2>
        <nav>
          <ul className="space-y-1">
            <NavItem 
              icon={<LayoutDashboard size={18} />} 
              label="Dashboard" 
              active={currentPage === 'dashboard'}
              onClick={() => onPageChange('dashboard')}
            />
            <NavItem 
              icon={<BarChartBig size={18} />} 
              label="Analytics" 
              active={currentPage === 'analytics'}
              onClick={() => onPageChange('analytics')}
            />
            <NavItem 
              icon={<AlertTriangle size={18} />} 
              label="Anomalies" 
              active={currentPage === 'anomalies'}
              onClick={() => onPageChange('anomalies')}
            />
            <NavItem 
              icon={<LineChart size={18} />} 
              label="Trends" 
              active={currentPage === 'trends'}
              onClick={() => onPageChange('trends')}
            />
          </ul>
        </nav>

        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-8 mb-3">Settings</h2>
        <nav>
          <ul className="space-y-1">
            <NavItem 
              icon={<Settings size={18} />} 
              label="Preferences" 
              active={currentPage === 'preferences'}
              onClick={() => onPageChange('preferences')}
            />
            <NavItem 
              icon={<HelpCircle size={18} />} 
              label="Help & Support" 
              active={currentPage === 'help'}
              onClick={() => onPageChange('help')}
            />
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;