import React from 'react';
import { AlertTriangle, Shield, CheckCircle, XCircle } from 'lucide-react';
import { getAlertSeverity } from '../../utils/dataProcessing';

const AlertsAndSafety = ({ cycle }) => {
  if (!cycle) return null;

  const alertSeverity = getAlertSeverity(cycle.alert_details);
  const warnings = cycle.alert_details?.warnings || [];
  const protections = cycle.alert_details?.protections || [];

  const getSeverityIcon = (level) => {
    switch (level) {
      case 'critical':
        return XCircle;
      case 'warning':
        return AlertTriangle;
      default:
        return CheckCircle;
    }
  };

  const getSeverityColor = (level) => {
    switch (level) {
      case 'critical':
        return 'text-red-600';
      case 'warning':
        return 'text-yellow-600';
      default:
        return 'text-green-600';
    }
  };

  const getSeverityBg = (level) => {
    switch (level) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-green-50 border-green-200';
    }
  };

  const StatusIcon = getSeverityIcon(alertSeverity.level);

  return (
    <div className="card">
      <div className="flex items-center space-x-2 mb-4">
        <Shield className="h-5 w-5 text-primary-600" />
        <h3 className="text-lg font-semibold text-gray-900">Alerts & Safety</h3>
      </div>

      {/* Overall Status */}
      <div className={`p-4 rounded-lg border-2 mb-4 ${getSeverityBg(alertSeverity.level)}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <StatusIcon className={`h-6 w-6 ${getSeverityColor(alertSeverity.level)}`} />
            <div>
              <div className="font-medium text-gray-900">
                {alertSeverity.level === 'none' ? 'All Systems Normal' :
                 alertSeverity.level === 'warning' ? 'Warnings Detected' :
                 'Critical Issues Detected'}
              </div>
              <div className={`text-sm ${getSeverityColor(alertSeverity.level)}`}>
                {alertSeverity.level === 'none' ? 'No alerts for this cycle' :
                 `${alertSeverity.count} ${alertSeverity.level}(s) active`}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Protections */}
      {protections.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <XCircle className="h-4 w-4 text-red-600" />
            <span className="font-medium text-red-800">Protection Events</span>
            <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
              {protections.length}
            </span>
          </div>
          <div className="space-y-2">
            {protections.map((protection, index) => (
              <div key={index} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="text-sm text-red-800 font-medium">{protection}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <span className="font-medium text-yellow-800">Warnings</span>
            <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
              {warnings.length}
            </span>
          </div>
          <div className="space-y-2">
            {warnings.map((warning, index) => (
              <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="text-sm text-yellow-800 font-medium">{warning}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No Alerts */}
      {warnings.length === 0 && protections.length === 0 && (
        <div className="text-center py-6">
          <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
          <div className="text-green-800 font-medium">No Safety Issues</div>
          <div className="text-sm text-green-600">All systems operating normally</div>
        </div>
      )}

      {/* Safety Summary */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-600">
          <div className="font-medium mb-1">Safety Summary</div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-red-600 font-medium">{protections.length}</span> Protection Events
            </div>
            <div>
              <span className="text-yellow-600 font-medium">{warnings.length}</span> Warnings
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertsAndSafety;