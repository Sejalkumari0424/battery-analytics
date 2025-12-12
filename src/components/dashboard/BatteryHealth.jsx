import React from 'react';
import { Battery, TrendingDown, Zap } from 'lucide-react';
import { formatMetricValue, getHealthStatus } from '../../utils/dataProcessing';

const BatteryHealth = ({ cycle }) => {
  if (!cycle) return null;

  // Calculate estimated SOH (assuming we start at 100% and subtract drops)
  const estimatedSOH = 100 - (cycle.soh_drop || 0);
  const healthStatus = getHealthStatus(estimatedSOH);

  const healthMetrics = [
    {
      label: 'SOH Drop',
      value: formatMetricValue(cycle.soh_drop, '%', 3),
      icon: TrendingDown,
      color: cycle.soh_drop > 0.1 ? 'text-red-600' : 'text-green-600',
      bgColor: cycle.soh_drop > 0.1 ? 'bg-red-50' : 'bg-green-50'
    },
    {
      label: 'Average SOC',
      value: formatMetricValue(cycle.average_soc, '%'),
      icon: Battery,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'SOC Range',
      value: `${formatMetricValue(cycle.min_soc, '%')} - ${formatMetricValue(cycle.max_soc, '%')}`,
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const voltageMetrics = [
    {
      label: 'Average Voltage',
      value: formatMetricValue(cycle.voltage_avg, 'V'),
      color: 'text-gray-700'
    },
    {
      label: 'Min Voltage',
      value: formatMetricValue(cycle.voltage_min, 'V'),
      color: 'text-red-600'
    },
    {
      label: 'Max Voltage',
      value: formatMetricValue(cycle.voltage_max, 'V'),
      color: 'text-green-600'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Battery className="h-5 w-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">Battery Health & SOC</h3>
      </div>

      {/* Health Status */}
      <div className={`p-4 rounded-lg mb-4 ${healthStatus.bgColor}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-gray-700">Estimated Health Status</div>
            <div className={`text-xl font-bold ${healthStatus.color}`}>
              {healthStatus.status}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">Estimated SOH</div>
            <div className={`text-2xl font-bold ${healthStatus.color}`}>
              {formatMetricValue(estimatedSOH, '%')}
            </div>
          </div>
        </div>
      </div>

      {/* SOC Metrics */}
      <div className="space-y-3 mb-4">
        {healthMetrics.map((metric, index) => (
          <div key={index} className={`p-3 rounded-lg ${metric.bgColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <metric.icon className={`h-5 w-5 ${metric.color}`} />
                <span className="text-sm font-medium text-gray-700">{metric.label}</span>
              </div>
              <span className={`font-bold ${metric.color}`}>{metric.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Voltage Information */}
      <div className="border-t border-gray-200 pt-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Voltage Metrics</div>
        <div className="grid grid-cols-3 gap-2">
          {voltageMetrics.map((metric, index) => (
            <div key={index} className="text-center p-2 bg-gray-50 rounded">
              <div className="text-xs text-gray-600">{metric.label}</div>
              <div className={`font-bold ${metric.color}`}>{metric.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Health Insights */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <div className="font-medium mb-1">Health Insights</div>
          <div>
            {cycle.soh_drop > 0.1 ? (
              <span className="text-red-600">
                Significant health drop detected ({formatMetricValue(cycle.soh_drop, '%', 3)})
              </span>
            ) : cycle.soh_drop > 0 ? (
              <span className="text-yellow-600">
                Minor health drop ({formatMetricValue(cycle.soh_drop, '%', 3)})
              </span>
            ) : (
              <span className="text-green-600">
                No health degradation detected this cycle
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatteryHealth;