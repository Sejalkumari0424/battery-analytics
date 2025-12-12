import React, { useState } from 'react';
import { TrendingDown, TrendingUp, BarChart3, LineChart } from 'lucide-react';
import { LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { calculateTrends, formatMetricValue } from '../../utils/dataProcessing';

const TrendAnalysis = ({ cycles, currentCycle }) => {
  const [selectedMetric, setSelectedMetric] = useState('soh');
  
  if (!cycles || cycles.length < 2) return null;

  const trends = calculateTrends(cycles);
  const sortedCycles = [...cycles].sort((a, b) => a.cycle_number - b.cycle_number);

  const metricOptions = [
    { value: 'soh', label: 'State of Health', unit: '%' },
    { value: 'temperature', label: 'Average Temperature', unit: '°C' },
    { value: 'soc_avg', label: 'Average SOC', unit: '%' },
    { value: 'voltage_avg', label: 'Average Voltage', unit: 'V' },
    { value: 'charging_count', label: 'Charging Events', unit: '' }
  ];

  const getChartData = () => {
    return sortedCycles.map((cycle, index) => {
      let value;
      switch (selectedMetric) {
        case 'soh':
          // Calculate cumulative SOH drop
          const cumulativeSOHDrop = sortedCycles
            .slice(0, index + 1)
            .reduce((sum, c) => sum + (c.soh_drop || 0), 0);
          value = 100 - cumulativeSOHDrop;
          break;
        case 'temperature':
          value = cycle.average_temperature;
          break;
        case 'soc_avg':
          value = cycle.average_soc;
          break;
        case 'voltage_avg':
          value = cycle.voltage_avg;
          break;
        case 'charging_count':
          value = cycle.charging_instances_count;
          break;
        default:
          value = 0;
      }
      
      return {
        cycle: cycle.cycle_number,
        value: value || 0,
        date: new Date(cycle.cycle_start_time).toLocaleDateString()
      };
    });
  };

  const chartData = getChartData();
  const selectedOption = metricOptions.find(opt => opt.value === selectedMetric);

  const getTrendDirection = (data) => {
    if (data.length < 2) return 'stable';
    const first = data[0].value;
    const last = data[data.length - 1].value;
    const change = ((last - first) / first) * 100;
    
    if (change > 5) return 'increasing';
    if (change < -5) return 'decreasing';
    return 'stable';
  };

  const trendDirection = getTrendDirection(chartData);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium">{`Cycle ${label}`}</p>
          <p className="text-blue-600">
            {`${selectedOption.label}: ${formatMetricValue(data.value, selectedOption.unit)}`}
          </p>
          <p className="text-gray-600 text-xs">{data.date}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Long-term Trends</h3>
        </div>
        
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Metric:</span>
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {metricOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Trend Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="p-3 bg-blue-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <LineChart className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Data Points</span>
          </div>
          <div className="text-xl font-bold text-blue-600">{cycles.length}</div>
        </div>
        
        <div className="p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Cycle Range</span>
          </div>
          <div className="text-xl font-bold text-gray-700">
            {Math.min(...sortedCycles.map(c => c.cycle_number))} - {Math.max(...sortedCycles.map(c => c.cycle_number))}
          </div>
        </div>
        
        <div className={`p-3 rounded-lg ${
          trendDirection === 'increasing' ? 'bg-green-50' :
          trendDirection === 'decreasing' ? 'bg-red-50' : 'bg-yellow-50'
        }`}>
          <div className="flex items-center space-x-2">
            {trendDirection === 'increasing' ? (
              <TrendingUp className="h-4 w-4 text-green-600" />
            ) : trendDirection === 'decreasing' ? (
              <TrendingDown className="h-4 w-4 text-red-600" />
            ) : (
              <BarChart3 className="h-4 w-4 text-yellow-600" />
            )}
            <span className={`text-sm font-medium ${
              trendDirection === 'increasing' ? 'text-green-800' :
              trendDirection === 'decreasing' ? 'text-red-800' : 'text-yellow-800'
            }`}>
              Trend
            </span>
          </div>
          <div className={`text-xl font-bold ${
            trendDirection === 'increasing' ? 'text-green-600' :
            trendDirection === 'decreasing' ? 'text-red-600' : 'text-yellow-600'
          }`}>
            {trendDirection === 'increasing' ? 'Rising' :
             trendDirection === 'decreasing' ? 'Declining' : 'Stable'}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsLineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="cycle" 
              tick={{ fontSize: 12 }}
              label={{ value: 'Cycle Number', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              label={{ value: `${selectedOption.label} (${selectedOption.unit})`, angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#3b82f6" 
              strokeWidth={2}
              dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2 }}
            />
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>

      {/* Trend Insights */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <div className="font-medium mb-1">Trend Insights</div>
          {selectedMetric === 'soh' && trends?.soh && (
            <div>
              {trends.soh.trend === 'declining' ? (
                <span className="text-red-600">
                  Significant SOH decline detected ({formatMetricValue(trends.soh.change, '%')} total)
                </span>
              ) : trends.soh.trend === 'slight_decline' ? (
                <span className="text-yellow-600">
                  Minor SOH decline ({formatMetricValue(trends.soh.change, '%')} total)
                </span>
              ) : (
                <span className="text-green-600">
                  SOH remains stable across cycles
                </span>
              )}
            </div>
          )}
          {selectedMetric === 'temperature' && (
            <div>
              Average temperature trend is {trendDirection} across {cycles.length} cycles
            </div>
          )}
          {selectedMetric !== 'soh' && selectedMetric !== 'temperature' && (
            <div>
              {selectedOption.label} shows a {trendDirection} trend over {cycles.length} cycles
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrendAnalysis;