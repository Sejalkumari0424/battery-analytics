import React, { useState } from 'react';
import { Thermometer, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { processTemperatureDistribution, calculateTemperaturePercentages, formatMetricValue } from '../../utils/dataProcessing';

const TemperatureDistribution = ({ cycle }) => {
  const [samplingRate, setSamplingRate] = useState('5deg');
  
  if (!cycle) return null;

  const samplingOptions = [
    { value: '5deg', label: '5°C' },
    { value: '10deg', label: '10°C' },
    { value: '15deg', label: '15°C' },
    { value: '20deg', label: '20°C' }
  ];

  const tempData = processTemperatureDistribution(cycle, samplingRate);
  const tempDataWithPercentages = calculateTemperaturePercentages(tempData);
  
  const totalMinutes = tempDataWithPercentages.reduce((sum, item) => sum + item.minutes, 0);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium">{`Temperature: ${label}`}</p>
          <p className="text-blue-600">{`Time: ${data.minutes.toFixed(1)} minutes`}</p>
          <p className="text-gray-600">{`Percentage: ${data.percentage.toFixed(1)}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Thermometer className="h-5 w-5 text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-900">Temperature Distribution</h3>
        </div>
        
        {/* Sampling Rate Toggle */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">Sampling:</span>
          <select
            value={samplingRate}
            onChange={(e) => setSamplingRate(e.target.value)}
            className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          >
            {samplingOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Temperature Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="text-xs text-gray-600">Average</div>
          <div className="text-lg font-bold text-blue-600">
            {formatMetricValue(cycle.average_temperature, '°C')}
          </div>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-xs text-gray-600">Total Time</div>
          <div className="text-lg font-bold text-green-600">
            {totalMinutes.toFixed(0)}m
          </div>
        </div>
        <div className="text-center p-3 bg-purple-50 rounded-lg">
          <div className="text-xs text-gray-600">Ranges</div>
          <div className="text-lg font-bold text-purple-600">
            {tempDataWithPercentages.length}
          </div>
        </div>
      </div>

      {/* Chart */}
      {tempDataWithPercentages.length > 0 ? (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={tempDataWithPercentages} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="range" 
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="minutes" 
                fill="#3b82f6" 
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-64 flex items-center justify-center text-gray-500">
          <div className="text-center">
            <BarChart3 className="h-12 w-12 mx-auto mb-2 text-gray-300" />
            <div>No temperature distribution data available</div>
          </div>
        </div>
      )}

      {/* Temperature Insights */}
      {tempDataWithPercentages.length > 0 && (
        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-600">
            <div className="font-medium mb-1">Temperature Insights</div>
            {(() => {
              const maxRange = tempDataWithPercentages.reduce((max, item) => 
                item.minutes > max.minutes ? item : max
              );
              return (
                <div>
                  Most time spent in {maxRange.range}°C range ({maxRange.percentage.toFixed(1)}% of cycle)
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default TemperatureDistribution;