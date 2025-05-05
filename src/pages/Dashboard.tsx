import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  MoreHorizontal, 
  AlertTriangle, 
  Zap, 
  BarChart3,
  Clock,
  TrendingUp,
  RefreshCw,
  Download
} from 'lucide-react';
import AnomalyChartCard from '../components/AnomalyChartCard';
import MetricCard from '../components/MetricCard';
import InsightPanel from '../components/InsightPanel';
import AnomalyTable from '../components/AnomalyTable';

const Dashboard: React.FC = () => {
  const [lastUpdated] = React.useState(new Date());
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-500 mt-1">Your AI-powered analytics overview</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center text-sm text-slate-500">
            <Clock size={14} className="mr-1" />
            <span>Updated {lastUpdated.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
          </div>
          <button className="flex items-center gap-1 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <RefreshCw size={14} />
            <span>Refresh</span>
          </button>
          <button className="flex items-center gap-1 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <Download size={14} />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Anomalies Detected" 
          value="24" 
          change="+7" 
          trend="up" 
          icon={<AlertTriangle size={18} />} 
          iconColor="amber"
        />
        <MetricCard 
          title="Resolution Time" 
          value="1.8h" 
          change="-0.5" 
          trend="down" 
          icon={<Zap size={18} />} 
          iconColor="green"
        />
        <MetricCard 
          title="Data Points" 
          value="1.2M" 
          change="+8.7%" 
          trend="up" 
          icon={<BarChart3 size={18} />} 
          iconColor="blue"
        />
        <MetricCard 
          title="Accuracy" 
          value="98.3%" 
          change="+0.5%" 
          trend="up" 
          icon={<TrendingUp size={18} />} 
          iconColor="indigo"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AnomalyChartCard />
        </div>
        <div className="lg:col-span-1">
          <InsightPanel />
        </div>
      </div>

      <div>
        <AnomalyTable />
      </div>
    </div>
  );
};

export default Dashboard;