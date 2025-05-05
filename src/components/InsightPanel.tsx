import React from 'react';
import { AlertTriangle, BarChart, Zap, RefreshCw } from 'lucide-react';

interface InsightProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
  iconColor: string;
}

const Insight: React.FC<InsightProps> = ({ icon, title, description, iconBg, iconColor }) => (
  <div className="p-4 border-b border-slate-100 last:border-b-0">
    <div className="flex gap-3">
      <div className={`${iconBg} ${iconColor} p-2 rounded-lg h-min`}>
        {icon}
      </div>
      <div>
        <h3 className="font-medium text-slate-800 mb-1">{title}</h3>
        <p className="text-sm text-slate-600">{description}</p>
      </div>
    </div>
  </div>
);

const InsightPanel: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="p-5 border-b border-slate-200 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">AI Insights</h2>
          <p className="text-sm text-slate-500">Latest observations</p>
        </div>
        <button className="text-blue-500 hover:text-blue-700 p-1 rounded-full hover:bg-blue-50 transition-colors">
          <RefreshCw size={16} />
        </button>
      </div>
      <div>
        <Insight 
          icon={<AlertTriangle size={18} />} 
          title="Server Response Time Spike" 
          description="3 anomalies detected in the last 24 hours, 27% above normal threshold."
          iconBg="bg-amber-100"
          iconColor="text-amber-600"
        />
        <Insight 
          icon={<BarChart size={18} />} 
          title="User Engagement Patterns" 
          description="Weekly active users growing 12% faster than predicted trend line."
          iconBg="bg-blue-100"
          iconColor="text-blue-600"
        />
        <Insight 
          icon={<Zap size={18} />} 
          title="System Performance" 
          description="Database queries optimized, resulting in 18% faster load times."
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
        />
      </div>
      
      <div className="bg-slate-50 p-4">
        <button className="w-full text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">
          View All Insights
        </button>
      </div>
    </div>
  );
};

export default InsightPanel;