import React from 'react';
import { Zap, Battery, TrendingUp } from 'lucide-react';
import { formatMetricValue } from '../../utils/dataProcessing';

const ChargingInsights = ({ cycle }) => {
  if (!cycle) return null;

  const chargingMetrics = [
    {
      label: 'Charging Events',
      value: cycle.charging_instances_count || 0,
      icon: Zap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Avg Charge Start SOC',
      value: formatMetricValue(cycle.average_charge_start_soc, '%'),
      icon: Battery,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    }
  ];

  const getChargingBehavior = () => {
    const chargingCount = cycle.charging_instances_count || 0;
    const avgStartSOC = cycle.average_charge_start_soc || 0;

    if (chargingCount === 0) {
      return {
        behavior: 'No Charging',
        description: 'Battery was not charged during this cycle',
        color: 'text-gray-600',
        bgColor: 'bg-gray-50'
      };
    }

    if (chargingCount === 1) {
      if (avgStartSOC < 20) {
        return {
          behavior: 'Deep Discharge Charging',
          description: 'Single charge from low SOC - good for battery longevity',
          color: 'text-green-600',
          bgColor: 'bg-green-50'
        };
      } else if (avgStartSOC > 80) {
        return {
          behavior: 'Top-up Charging',
          description: 'Charging from high SOC - frequent top-ups',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50'
        };
      } else {
        return {
          behavior: 'Normal Charging',
          description: 'Single charge from moderate SOC',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50'
        };
      }
    }

    return {
      behavior: 'Frequent Charging',
      description: `${chargingCount} charging events - may indicate heavy usage`,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    };
  };

  const chargingBehavior = getChargingBehavior();

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Zap className="h-5 w-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">Charging Insights</h3>
      </div>

      {/* Charging Behavior */}
      <div className={`p-4 rounded-lg mb-4 ${chargingBehavior.bgColor}`}>
        <div className="flex items-center space-x-3">
          <TrendingUp className={`h-6 w-6 ${chargingBehavior.color}`} />
          <div>
            <div className={`font-medium ${chargingBehavior.color}`}>
              {chargingBehavior.behavior}
            </div>
            <div className="text-sm text-gray-600">
              {chargingBehavior.description}
            </div>
          </div>
        </div>
      </div>

      {/* Charging Metrics */}
      <div className="space-y-3 mb-4">
        {chargingMetrics.map((metric, index) => (
          <div key={index} className={`p-3 rounded-lg ${metric.bgColor}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <metric.icon className={`h-5 w-5 ${metric.color}`} />
                <span className="text-sm font-medium text-gray-700">{metric.label}</span>
              </div>
              <span className={`text-lg font-bold ${metric.color}`}>{metric.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charging Analysis */}
      <div className="border-t border-gray-200 pt-4">
        <div className="text-sm font-medium text-gray-700 mb-2">Charging Analysis</div>
        
        {(cycle.charging_instances_count || 0) > 0 ? (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">SOC Range:</span>
              <span className="font-medium">
                {formatMetricValue(cycle.min_soc, '%')} → {formatMetricValue(cycle.max_soc, '%')}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">SOC Swing:</span>
              <span className="font-medium">
                {formatMetricValue((cycle.max_soc || 0) - (cycle.min_soc || 0), '%')}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Avg Charge Start:</span>
              <span className="font-medium">
                {formatMetricValue(cycle.average_charge_start_soc, '%')}
              </span>
            </div>
          </div>
        ) : (
          <div className="text-sm text-gray-500 text-center py-2">
            No charging activity recorded
          </div>
        )}
      </div>

      {/* Charging Recommendations */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <div className="font-medium mb-1">Recommendations</div>
          {(cycle.charging_instances_count || 0) === 0 ? (
            <div>Monitor battery levels to ensure adequate charging</div>
          ) : (cycle.average_charge_start_soc || 0) < 20 ? (
            <div className="text-green-600">Good charging practice - allowing deep discharge</div>
          ) : (cycle.average_charge_start_soc || 0) > 80 ? (
            <div className="text-yellow-600">Consider allowing deeper discharge for better battery health</div>
          ) : (cycle.charging_instances_count || 0) > 3 ? (
            <div className="text-orange-600">Frequent charging detected - monitor usage patterns</div>
          ) : (
            <div className="text-blue-600">Normal charging behavior observed</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChargingInsights;