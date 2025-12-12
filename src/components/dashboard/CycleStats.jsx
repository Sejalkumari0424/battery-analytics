import React from 'react';
import { Clock, Calendar, RotateCcw, Timer } from 'lucide-react';
import { formatDateTime, formatDuration } from '../../utils/dataProcessing';

const CycleStats = ({ cycle }) => {
  if (!cycle) return null;

  const stats = [
    {
      label: 'Cycle Number',
      value: cycle.cycle_number,
      icon: RotateCcw,
      color: 'text-blue-600'
    },
    {
      label: 'Start Time',
      value: formatDateTime(cycle.cycle_start_time),
      icon: Calendar,
      color: 'text-green-600'
    },
    {
      label: 'End Time',
      value: formatDateTime(cycle.cycle_end_time),
      icon: Calendar,
      color: 'text-red-600'
    },
    {
      label: 'Duration',
      value: formatDuration(cycle.cycle_duration_hours),
      icon: Timer,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Clock className="h-5 w-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">Cycle Statistics</h3>
      </div>

      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
              <span className="text-sm font-medium text-gray-700">{stat.label}</span>
            </div>
            <span className="text-sm font-semibold text-gray-900">{stat.value}</span>
          </div>
        ))}
      </div>

      {/* Additional Info */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 space-y-1">
          <div>IMEI: {cycle.imei}</div>
          {cycle.cycle_start_time && cycle.cycle_end_time && (
            <div>
              Date Range: {new Date(cycle.cycle_start_time).toLocaleDateString()} - {new Date(cycle.cycle_end_time).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CycleStats;