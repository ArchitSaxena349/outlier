import React from 'react';
import { ChevronDown, AlertTriangle, Clock, ExternalLink, ArrowUpDown } from 'lucide-react';

// Mock data for anomalies
const anomalies = [
  {
    id: 'ANM-001',
    name: 'API Response Time Spike',
    severity: 'High',
    timestamp: '2025-02-10T14:30:00',
    status: 'Active',
    metric: 'Response Time',
    value: '2.7s',
    threshold: '1.0s'
  },
  {
    id: 'ANM-002',
    name: 'Database Connection Failures',
    severity: 'Critical',
    timestamp: '2025-02-10T12:15:00',
    status: 'Investigating',
    metric: 'Error Rate',
    value: '5.2%',
    threshold: '1.0%'
  },
  {
    id: 'ANM-003',
    name: 'Unusual Login Pattern',
    severity: 'Medium',
    timestamp: '2025-02-10T08:45:00',
    status: 'Resolved',
    metric: 'Authentication',
    value: '25 attempts',
    threshold: '10 attempts'
  },
  {
    id: 'ANM-004',
    name: 'Memory Usage Spike',
    severity: 'Low',
    timestamp: '2025-02-09T22:20:00',
    status: 'Resolved',
    metric: 'Memory',
    value: '87%',
    threshold: '75%'
  },
  {
    id: 'ANM-005',
    name: 'Traffic Surge',
    severity: 'Medium',
    timestamp: '2025-02-09T16:10:00',
    status: 'Monitoring',
    metric: 'Requests/min',
    value: '1,240',
    threshold: '900'
  }
];

const getSeverityStyles = (severity: string) => {
  switch (severity) {
    case 'Critical':
      return 'bg-red-100 text-red-800';
    case 'High':
      return 'bg-orange-100 text-orange-800';
    case 'Medium':
      return 'bg-amber-100 text-amber-800';
    case 'Low':
      return 'bg-blue-100 text-blue-800';
    default:
      return 'bg-slate-100 text-slate-800';
  }
};

const getStatusStyles = (status: string) => {
  switch (status) {
    case 'Active':
      return 'bg-red-100 text-red-800';
    case 'Investigating':
      return 'bg-purple-100 text-purple-800';
    case 'Monitoring':
      return 'bg-blue-100 text-blue-800';
    case 'Resolved':
      return 'bg-emerald-100 text-emerald-800';
    default:
      return 'bg-slate-100 text-slate-800';
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const AnomalyTable: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="p-5 border-b border-slate-200 flex justify-between items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Recent Anomalies</h2>
          <p className="text-sm text-slate-500">Detected in the last 24 hours</p>
        </div>
        <div>
          <button className="flex items-center gap-1.5 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <span>Filter</span>
            <ChevronDown size={14} />
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-slate-50 text-left text-sm text-slate-500">
              <th className="px-6 py-3 font-medium">
                <div className="flex items-center gap-1">
                  <span>Anomaly</span>
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th className="px-6 py-3 font-medium">
                <div className="flex items-center gap-1">
                  <span>Severity</span>
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th className="px-6 py-3 font-medium">
                <div className="flex items-center gap-1">
                  <span>Time</span>
                  <ArrowUpDown size={14} />
                </div>
              </th>
              <th className="px-6 py-3 font-medium">Metric</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {anomalies.map((anomaly) => (
              <tr key={anomaly.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-1.5 rounded-lg flex-shrink-0 ${getSeverityStyles(anomaly.severity).split(' ')[0]}`}>
                      <AlertTriangle size={16} className={getSeverityStyles(anomaly.severity).split(' ')[1]} />
                    </div>
                    <div>
                      <div className="font-medium text-slate-800">{anomaly.name}</div>
                      <div className="text-xs text-slate-500">{anomaly.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`${getSeverityStyles(anomaly.severity)} text-xs px-2.5 py-1 rounded-full font-medium`}>
                    {anomaly.severity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-slate-600">
                    <Clock size={14} />
                    <span>{formatDate(anomaly.timestamp)}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div>
                    <div className="text-slate-800">{anomaly.metric}</div>
                    <div className="text-xs text-slate-500">
                      <span className="font-medium">{anomaly.value}</span> / threshold: {anomaly.threshold}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`${getStatusStyles(anomaly.status)} text-xs px-2.5 py-1 rounded-full font-medium`}>
                    {anomaly.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 p-1.5 rounded-lg transition-colors">
                    <ExternalLink size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="flex items-center justify-between bg-slate-50 px-6 py-3">
        <div className="text-sm text-slate-500">
          Showing 5 of 24 anomalies
        </div>
        <div className="flex gap-2">
          <button className="px-3 py-1 border border-slate-300 rounded text-sm bg-white hover:bg-slate-50 text-slate-600 transition-colors">
            Previous
          </button>
          <button className="px-3 py-1 border border-slate-300 rounded text-sm bg-white hover:bg-slate-50 text-slate-600 transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnomalyTable;