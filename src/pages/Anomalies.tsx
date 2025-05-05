import React from 'react';
import { AlertTriangle, Filter, RefreshCw, Download } from 'lucide-react';
import AnomalyTable from '../components/AnomalyTable';
import AnomalyChartCard from '../components/AnomalyChartCard';

const Anomalies: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Anomalies</h1>
          <p className="text-slate-500 mt-1">Monitor and analyze detected anomalies</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <Filter size={14} />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-1.5 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <RefreshCw size={14} />
            <span>Refresh</span>
          </button>
          <button className="flex items-center gap-1.5 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <Download size={14} />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
              <AlertTriangle size={20} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-800">24</h2>
              <p className="text-sm text-slate-500">Active Anomalies</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Critical</span>
              <span className="font-medium text-red-600">8</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">High</span>
              <span className="font-medium text-orange-600">6</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Medium</span>
              <span className="font-medium text-amber-600">7</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-600">Low</span>
              <span className="font-medium text-blue-600">3</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Resolution Time</h2>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">Average</span>
                <span className="font-medium text-slate-800">1.8h</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full">
                <div className="w-3/4 h-full bg-emerald-500 rounded-full"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-600">Target</span>
                <span className="font-medium text-slate-800">2.0h</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full">
                <div className="w-full h-full bg-blue-500 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Detection Accuracy</h2>
          <div className="relative pt-8">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-slate-800">98.3%</div>
                <div className="text-sm text-slate-500">Accuracy Rate</div>
              </div>
            </div>
            <svg className="w-full h-32" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="10"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#3b82f6"
                strokeWidth="10"
                strokeDasharray="283"
                strokeDashoffset="5"
                transform="rotate(-90 50 50)"
              />
            </svg>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <AnomalyChartCard />
        <AnomalyTable />
      </div>
    </div>
  );
};

export default Anomalies;