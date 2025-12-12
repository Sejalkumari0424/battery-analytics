import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Database } from 'lucide-react';

const CycleNavigation = ({ 
  cycles, 
  currentCycle, 
  onCycleSelect, 
  onLoadAllCycles,
  allCyclesLoaded,
  loading 
}) => {
  const [selectedCycleNumber, setSelectedCycleNumber] = useState(
    currentCycle?.cycle_number || ''
  );

  const sortedCycles = [...cycles].sort((a, b) => b.cycle_number - a.cycle_number);
  const currentIndex = sortedCycles.findIndex(c => c.cycle_number === currentCycle?.cycle_number);
  
  const handlePrevious = () => {
    if (currentIndex < sortedCycles.length - 1) {
      const prevCycle = sortedCycles[currentIndex + 1];
      onCycleSelect(prevCycle.cycle_number);
      setSelectedCycleNumber(prevCycle.cycle_number);
    }
  };

  const handleNext = () => {
    if (currentIndex > 0) {
      const nextCycle = sortedCycles[currentIndex - 1];
      onCycleSelect(nextCycle.cycle_number);
      setSelectedCycleNumber(nextCycle.cycle_number);
    }
  };

  const handleCycleSelect = (cycleNumber) => {
    onCycleSelect(parseInt(cycleNumber));
    setSelectedCycleNumber(cycleNumber);
  };

  const handleSliderChange = (e) => {
    const cycleNumber = parseInt(e.target.value);
    handleCycleSelect(cycleNumber);
  };

  React.useEffect(() => {
    if (currentCycle) {
      setSelectedCycleNumber(currentCycle.cycle_number);
    }
  }, [currentCycle]);

  if (!cycles.length) return null;

  const minCycle = Math.min(...sortedCycles.map(c => c.cycle_number));
  const maxCycle = Math.max(...sortedCycles.map(c => c.cycle_number));

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Cycle Navigation</h2>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">
            {cycles.length} cycles loaded
          </span>
          {!allCyclesLoaded && (
            <button
              onClick={onLoadAllCycles}
              disabled={loading}
              className="btn-secondary text-xs flex items-center space-x-1"
            >
              <Database className="h-3 w-3" />
              <span>Load All</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-4">
        {/* Cycle Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>Cycle {minCycle}</span>
            <span className="font-medium">
              Current: Cycle {currentCycle?.cycle_number}
            </span>
            <span>Cycle {maxCycle}</span>
          </div>
          <input
            type="range"
            min={minCycle}
            max={maxCycle}
            value={currentCycle?.cycle_number || minCycle}
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            style={{
              background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${
                ((currentCycle?.cycle_number - minCycle) / (maxCycle - minCycle)) * 100
              }%, #e5e7eb ${
                ((currentCycle?.cycle_number - minCycle) / (maxCycle - minCycle)) * 100
              }%, #e5e7eb 100%)`
            }}
          />
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePrevious}
              disabled={currentIndex >= sortedCycles.length - 1}
              className="btn-secondary flex items-center space-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Previous</span>
            </button>
            
            <button
              onClick={handleNext}
              disabled={currentIndex <= 0}
              className="btn-secondary flex items-center space-x-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Cycle Dropdown */}
          <div className="flex items-center space-x-2">
            <label className="text-sm text-gray-600">Jump to:</label>
            <select
              value={selectedCycleNumber}
              onChange={(e) => handleCycleSelect(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {sortedCycles.map((cycle) => (
                <option key={cycle.cycle_number} value={cycle.cycle_number}>
                  Cycle {cycle.cycle_number}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 pt-2 border-t border-gray-200">
          <div className="text-center">
            <div className="text-xs text-gray-500">First Cycle</div>
            <div className="font-medium">{minCycle}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Latest Cycle</div>
            <div className="font-medium">{maxCycle}</div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">Total Range</div>
            <div className="font-medium">{maxCycle - minCycle + 1}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CycleNavigation;