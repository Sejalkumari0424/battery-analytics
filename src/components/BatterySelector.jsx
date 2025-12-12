import React from 'react';
import { Battery, Info } from 'lucide-react';

const BatterySelector = ({ 
  availableIMEIs, 
  selectedIMEI, 
  onIMEIChange, 
  summary, 
  loading 
}) => {
  const getSummaryForIMEI = (imei) => {
    if (!summary || !Array.isArray(summary)) return null;
    return summary.find(s => s.imei === imei);
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Battery className="h-5 w-5 text-primary-600" />
          <h2 className="text-lg font-semibold text-gray-900">Battery Selection</h2>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Info className="h-4 w-4" />
          <span>Authorized IMEIs only</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {availableIMEIs.map((imei) => {
          const batteryInfo = getSummaryForIMEI(imei);
          const isSelected = imei === selectedIMEI;
          
          return (
            <div
              key={imei}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                isSelected
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
              onClick={() => onIMEIChange(imei)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-mono text-sm font-medium text-gray-900">
                  {imei}
                </div>
                {isSelected && (
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                )}
              </div>
              
              {batteryInfo && (
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Total Cycles:</span>
                    <span className="font-medium">{batteryInfo.total_cycles || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Health:</span>
                    <span className="font-medium">{batteryInfo.avg_health || 'N/A'}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Updated:</span>
                    <span className="font-medium">
                      {batteryInfo.last_updated ? 
                        new Date(batteryInfo.last_updated).toLocaleDateString() : 
                        'N/A'
                      }
                    </span>
                  </div>
                </div>
              )}
              
              {!batteryInfo && !loading && (
                <div className="text-sm text-gray-500">
                  Click to load battery data
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BatterySelector;