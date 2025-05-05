import React from 'react';
import { BarChart3, Calendar, Download, ArrowDown, RefreshCw } from 'lucide-react';

const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Analytics</h1>
          <p className="text-slate-500 mt-1">Deep dive into your data patterns</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <Calendar size={14} />
            <span>Last 30 Days</span>
            <ArrowDown size={14} />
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-800">Data Distribution</h2>
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <BarChart3 size={20} />
            </div>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="w-full bg-blue-100 rounded-t"
                style={{ height: `${Math.random() * 100}%` }}
              />
            ))}
          </div>
          <div className="mt-4 grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">2.4M</div>
              <div className="text-sm text-slate-500">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">98.2%</div>
              <div className="text-sm text-slate-500">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">1.2s</div>
              <div className="text-sm text-slate-500">Avg. Time</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-800">45</div>
              <div className="text-sm text-slate-500">Patterns</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">Key Metrics</h2>
          <div className="space-y-4">
            {['Response Time', 'Error Rate', 'CPU Usage', 'Memory Usage'].map((metric) => (
              <div key={metric} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <span className="font-medium text-slate-700">{metric}</span>
                <div className="flex items-center gap-4">
                  <div className="w-32 h-2 bg-blue-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${Math.random() * 100}%` }}
                    />
                  </div>
                  <span className="text-sm text-slate-600">
                    {Math.round(Math.random() * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-6">Detailed Analysis</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Metric</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Current</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Previous</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'User Sessions', current: '12,543', previous: '11,900', change: '+5.4%' },
                { name: 'Avg. Load Time', current: '0.8s', previous: '1.2s', change: '-33.3%' },
                { name: 'Error Count', current: '23', previous: '45', change: '-48.9%' },
                { name: 'CPU Load', current: '45%', previous: '60%', change: '-25.0%' },
              ].map((row) => (
                <tr key={row.name} className="hover:bg-slate-50">
                  <td className="py-3 px-4">{row.name}</td>
                  <td className="py-3 px-4 font-medium text-slate-800">{row.current}</td>
                  <td className="py-3 px-4 text-slate-500">{row.previous}</td>
                  <td className="py-3 px-4 text-emerald-600">{row.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;