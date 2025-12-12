import React from 'react';
import { useBatteryData } from './hooks/useBatteryData';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import BatterySelector from './components/BatterySelector';
import CycleNavigation from './components/CycleNavigation';
import DashboardGrid from './components/DashboardGrid';

function App() {
  const {
    loading,
    error,
    summary,
    selectedIMEI,
    cycles,
    currentCycle,
    allCyclesLoaded,
    changeIMEI,
    selectCycle,
    loadAllCycles,
    cycleNumbers,
    availableIMEIs
  } = useBatteryData();

  const isApiError = error && error.includes('API unavailable');
  const isCriticalError = error && !error.includes('API unavailable');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* API Warning */}
        {isApiError && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div>
                <h3 className="text-sm font-medium text-yellow-800">Demo Mode</h3>
                <p className="text-sm text-yellow-700 mt-1">
                  API connection failed - showing demo data for visualization purposes
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Critical Error */}
        {isCriticalError && (
          <ErrorMessage message={error} />
        )}

        {/* Battery Selection */}
        <BatterySelector
          availableIMEIs={availableIMEIs}
          selectedIMEI={selectedIMEI}
          onIMEIChange={changeIMEI}
          summary={summary}
          loading={loading}
        />

        {/* Cycle Navigation */}
        {cycles.length > 0 && (
          <CycleNavigation
            cycles={cycles}
            currentCycle={currentCycle}
            onCycleSelect={selectCycle}
            onLoadAllCycles={loadAllCycles}
            allCyclesLoaded={allCyclesLoaded}
            loading={loading}
          />
        )}

        {/* Loading State */}
        {loading && <LoadingSpinner />}

        {/* Dashboard */}
        {currentCycle && !loading && (
          <DashboardGrid
            currentCycle={currentCycle}
            allCycles={cycles}
            allCyclesLoaded={allCyclesLoaded}
          />
        )}

        {/* No Data State */}
        {!currentCycle && !loading && cycles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">
              No cycle data available for the selected battery.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;