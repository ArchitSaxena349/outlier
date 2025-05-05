import React, { useEffect, useRef } from 'react';
import { Calendar, Download, MoreHorizontal, ArrowDown } from 'lucide-react';

// Mock data for the chart
const generateChartData = () => {
  const data = [];
  const today = new Date();
  
  for (let i = 30; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    
    // Base value with some randomness
    let value = 50 + Math.random() * 20;
    
    // Add some spikes (anomalies)
    if (i === 5 || i === 15 || i === 25) {
      value = 95 + Math.random() * 30;
    }
    
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      value: Math.round(value),
      isAnomaly: i === 5 || i === 15 || i === 25
    });
  }
  
  return data;
};

const chartData = generateChartData();

const AnomalyChartCard: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  
  // Render a simple visual representation of the chart with CSS
  useEffect(() => {
    if (chartRef.current) {
      // In a real implementation, we would use a charting library
      // For this demo, we're using a simplified CSS representation
    }
  }, []);
  
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md transition-shadow duration-300">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-semibold text-slate-800">Anomaly Detection</h2>
          <p className="text-sm text-slate-500">Last 30 days activity</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 hover:bg-slate-50 transition-colors">
            <Calendar size={14} />
            <span>Last 30 Days</span>
            <ArrowDown size={14} />
          </button>
          <button className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors">
            <MoreHorizontal size={18} />
          </button>
        </div>
      </div>
      
      <div ref={chartRef} className="h-64 w-full mb-4">
        <div className="relative h-full flex items-end">
          {chartData.map((item, index) => (
            <div 
              key={index} 
              className="flex-1 flex flex-col items-center justify-end h-full"
            >
              <div 
                className={`w-5/6 rounded-t ${
                  item.isAnomaly ? 'bg-red-500' : 'bg-blue-400'
                } transition-all duration-300 hover:opacity-80`}
                style={{ height: `${item.value}%` }}
              >
                {item.isAnomaly && (
                  <div className="relative">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-100 text-red-800 text-xs px-1.5 py-0.5 rounded-full whitespace-nowrap">
                      Anomaly
                    </div>
                  </div>
                )}
              </div>
              {index % 5 === 0 && (
                <div className="text-xs text-slate-500 mt-2 whitespace-nowrap overflow-hidden text-ellipsis w-12 text-center">
                  {item.date}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex items-center gap-4 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-400"></div>
          <span className="text-sm text-slate-600">Normal Data</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-sm text-slate-600">Anomaly</span>
        </div>
      </div>
    </div>
  );
};

export default AnomalyChartCard;