import React from 'react';
import { LineChart, Calendar, Download, ArrowDown, RefreshCw, TrendingUp } from 'lucide-react';

const Trends: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Trends</h1>
          <p className="text-slate-500 mt-1">Analyze patterns and predict future trends</p>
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

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          { title: 'User Growth', value: '+24.3%', trend: 'up' },
          { title: 'Response Time', value: '-12.5%', trend: 'down' },
          { title: 'Error Rate', value: '-8.7%', trend: 'down' },
          { title: 'System Load', value: '+5.2%', trend: 'up' },
        ].map((metric) => (
          <div key={metric.title} className="bg-white rounded-xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-500">{metric.title}</h3>
              <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
                <TrendingUp size={18} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-slate-800">{metric.value}</span>
              <span className={`text-sm ${
                metric.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
              }`}>
                vs last period
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-800">Trend Analysis</h2>
              <p className="text-sm text-slate-500">30-day pattern recognition</p>
            </div>
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <LineChart size={20} />
            </div>
          </div>
          <div className="h-64 flex items-end justify-between gap-2">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="w-full bg-blue-500 opacity-20 hover:opacity-100 transition-opacity rounded-t"
                style={{ height: `${Math.random() * 100}%` }}
              />
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">Predictive Insights</h2>
          <div className="space-y-4">
            {[
              { name: 'User Growth', prediction: '+15%', confidence: '92%' },
              { name: 'System Load', prediction: '+8%', confidence: '87%' },
              { name: 'Error Rate', prediction: '-12%', confidence: '94%' },
              { name: 'Response Time', prediction: '-5%', confidence: '89%' },
            ].map((insight) => (
              <div key={insight.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                <div>
                  <div className="font-medium text-slate-800">{insight.name}</div>
                  <div className="text-sm text-slate-500">Predicted: {insight.prediction}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-slate-800">Confidence</div>
                  <div className="text-sm text-blue-600">{insight.confidence}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-lg font-semibold text-slate-800 mb-6">Historical Trends</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Period</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Users</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Response Time</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">Error Rate</th>
                <th className="text-left py-3 px-4 text-slate-500 font-medium">System Load</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { period: 'Current', users: '15.2K', response: '0.8s', error: '0.5%', load: '45%' },
                { period: 'Last Week', users: '14.8K', response: '0.9s', error: '0.6%', load: '42%' },
                { period: '2 Weeks Ago', users: '14.1K', response: '1.1s', error: '0.8%', load: '38%' },
                { period: '3 Weeks Ago', users: '13.5K', response: '1.2s', error: '1.1%', load: '35%' },
              ].map((row) => (
                <tr key={row.period} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-medium text-slate-800">{row.period}</td>
                  <td className="py-3 px-4">{row.users}</td>
                  <td className="py-3 px-4">{row.response}</td>
                  <td className="py-3 px-4">{row.error}</td>
                  <td className="py-3 px-4">{row.load}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Trends;