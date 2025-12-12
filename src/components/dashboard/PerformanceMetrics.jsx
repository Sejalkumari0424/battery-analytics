import React from 'react';
import { Gauge, MapPin, Zap } from 'lucide-react';
import { formatMetricValue } from '../../utils/dataProcessing';

const PerformanceMetrics = ({ cycle }) => {
  if (!cycle) return null;

  const metrics = [
    {
      label: 'Total Distance',
      value: formatMetricValue(cycle.total_distance, ' km'),
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Average Speed',
      value: formatMetricValue(cycle.average_speed, ' km/h'),
      icon: Gauge,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Max Speed',
      value: formatMetricValue(cycle.max_speed, ' km/h'),
      icon: Zap,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Gauge className="h-5 w-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">Performance Metrics</h3>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className={`p-4 rounded-lg ${metric.bgColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <metric.icon className={`h-6 w-6 ${metric.color}`} />
                <div>
                  <div className="text-sm font-medium text-gray-700">{metric.label}</div>
                  <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Summary */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <div className="font-medium mb-1">Performance Summary</div>
          {cycle.total_distance > 0 ? (
            <div>
              Traveled {formatMetricValue(cycle.total_distance, ' km')} in {formatMetricValue(cycle.cycle_duration_hours, ' hours')}
              {cycle.average_speed > 0 && (
                <span> at an average speed of {formatMetricValue(cycle.average_speed, ' km/h')}</span>
              )}
            </div>
          ) : (
            <div>No movement data recorded for this cycle</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PerformanceMetrics;