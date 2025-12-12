import React from 'react';
import CycleStats from './dashboard/CycleStats';
import PerformanceMetrics from './dashboard/PerformanceMetrics';
import TemperatureDistribution from './dashboard/TemperatureDistribution';
import BatteryHealth from './dashboard/BatteryHealth';
import AlertsAndSafety from './dashboard/AlertsAndSafety';
import ChargingInsights from './dashboard/ChargingInsights';
import TrendAnalysis from './dashboard/TrendAnalysis';

const DashboardGrid = ({ currentCycle, allCycles, allCyclesLoaded }) => {
  return (
    <div className="space-y-6">
      {/* Top Row - Key Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CycleStats cycle={currentCycle} />
        <PerformanceMetrics cycle={currentCycle} />
      </div>

      {/* Middle Row - Health and Temperature */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BatteryHealth cycle={currentCycle} />
        <TemperatureDistribution cycle={currentCycle} />
      </div>

      {/* Bottom Row - Alerts and Charging */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AlertsAndSafety cycle={currentCycle} />
        <ChargingInsights cycle={currentCycle} />
      </div>

      {/* Trend Analysis - Full Width */}
      {allCyclesLoaded && allCycles.length > 1 && (
        <TrendAnalysis cycles={allCycles} currentCycle={currentCycle} />
      )}
    </div>
  );
};

export default DashboardGrid;