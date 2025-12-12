import { useState, useEffect, useCallback } from 'react';
import { batteryAPI, AUTHORIZED_IMEIS } from '../services/api';

// Generate demo data for when API is unavailable
const generateDemoData = (imei) => {
  const cycles = [];
  const now = new Date();
  
  for (let i = 1; i <= 10; i++) {
    const cycleStart = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000));
    const cycleEnd = new Date(cycleStart.getTime() + (Math.random() * 8 + 4) * 60 * 60 * 1000);
    
    cycles.push({
      imei,
      cycle_number: 100 - i + 1,
      cycle_start_time: cycleStart.toISOString(),
      cycle_end_time: cycleEnd.toISOString(),
      cycle_duration_hours: (cycleEnd - cycleStart) / (1000 * 60 * 60),
      soh_drop: Math.random() * 0.1,
      average_soc: 40 + Math.random() * 40,
      min_soc: 10 + Math.random() * 20,
      max_soc: 80 + Math.random() * 20,
      average_temperature: 25 + Math.random() * 15,
      temperature_dist_5deg: {
        "20-25": Math.random() * 60,
        "25-30": Math.random() * 120,
        "30-35": Math.random() * 90,
        "35-40": Math.random() * 30
      },
      total_distance: Math.random() * 200,
      average_speed: 20 + Math.random() * 40,
      max_speed: 60 + Math.random() * 40,
      charging_instances_count: Math.floor(Math.random() * 3) + 1,
      average_charge_start_soc: 20 + Math.random() * 30,
      voltage_avg: 48 + Math.random() * 4,
      voltage_min: 44 + Math.random() * 2,
      voltage_max: 52 + Math.random() * 2,
      alert_details: {
        warnings: Math.random() > 0.8 ? ["Temperature warning"] : [],
        protections: Math.random() > 0.95 ? ["Overvoltage protection"] : []
      }
    });
  }
  
  return cycles.sort((a, b) => b.cycle_number - a.cycle_number);
};

export const useBatteryData = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState(null);
  const [selectedIMEI, setSelectedIMEI] = useState(AUTHORIZED_IMEIS[0]);
  const [cycles, setCycles] = useState([]);
  const [currentCycle, setCurrentCycle] = useState(null);
  const [allCyclesLoaded, setAllCyclesLoaded] = useState(false);

  // Load summary data
  const loadSummary = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const summaryData = await batteryAPI.getSummary();
      setSummary(summaryData);
    } catch (err) {
      console.error('Summary load error:', err);
      // Don't show error for summary, just continue without it
      setSummary(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load cycles for selected IMEI
  const loadCycles = useCallback(async (imei = selectedIMEI, limit = 50) => {
    try {
      setLoading(true);
      setError(null);
      const cyclesData = await batteryAPI.getSnapshots(imei, limit, 0);
      const cycleArray = Array.isArray(cyclesData) ? cyclesData : cyclesData.data || [];
      setCycles(cycleArray);
      
      // Set the latest cycle as current
      if (cycleArray.length > 0) {
        const latestCycle = cycleArray.reduce((latest, cycle) => 
          cycle.cycle_number > latest.cycle_number ? cycle : latest
        );
        setCurrentCycle(latestCycle);
      }
    } catch (err) {
      console.error('Cycles load error:', err);
      // Load demo data if API fails
      const demoData = generateDemoData(imei);
      setCycles(demoData);
      if (demoData.length > 0) {
        setCurrentCycle(demoData[0]);
      }
      setError(`API unavailable - showing demo data. ${err.message}`);
    } finally {
      setLoading(false);
    }
  }, [selectedIMEI]);

  // Load all cycles for trend analysis
  const loadAllCycles = useCallback(async (imei = selectedIMEI) => {
    try {
      setLoading(true);
      setError(null);
      const allCycles = await batteryAPI.getAllCycles(imei);
      setCycles(allCycles);
      setAllCyclesLoaded(true);
      
      if (allCycles.length > 0) {
        const latestCycle = allCycles.reduce((latest, cycle) => 
          cycle.cycle_number > latest.cycle_number ? cycle : latest
        );
        setCurrentCycle(latestCycle);
      }
    } catch (err) {
      setError(`Failed to load all cycles: ${err.message}`);
      console.error('All cycles load error:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedIMEI]);

  // Load specific cycle
  const loadCycle = useCallback(async (imei, cycleNumber) => {
    try {
      setLoading(true);
      setError(null);
      const cycleData = await batteryAPI.getCycleData(imei, cycleNumber);
      setCurrentCycle(cycleData);
    } catch (err) {
      setError(`Failed to load cycle ${cycleNumber}: ${err.message}`);
      console.error('Cycle load error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Change selected IMEI
  const changeIMEI = useCallback((newIMEI) => {
    setSelectedIMEI(newIMEI);
    setCycles([]);
    setCurrentCycle(null);
    setAllCyclesLoaded(false);
  }, []);

  // Select cycle from loaded cycles
  const selectCycle = useCallback((cycleNumber) => {
    const cycle = cycles.find(c => c.cycle_number === cycleNumber);
    if (cycle) {
      setCurrentCycle(cycle);
    } else {
      // If cycle not in loaded data, fetch it
      loadCycle(selectedIMEI, cycleNumber);
    }
  }, [cycles, selectedIMEI, loadCycle]);

  // Initialize data on mount
  useEffect(() => {
    loadSummary();
    loadCycles();
  }, [loadSummary, loadCycles]);

  // Reload cycles when IMEI changes
  useEffect(() => {
    if (selectedIMEI) {
      loadCycles(selectedIMEI);
    }
  }, [selectedIMEI, loadCycles]);

  return {
    // State
    loading,
    error,
    summary,
    selectedIMEI,
    cycles,
    currentCycle,
    allCyclesLoaded,
    
    // Actions
    loadSummary,
    loadCycles,
    loadAllCycles,
    loadCycle,
    changeIMEI,
    selectCycle,
    
    // Computed
    availableIMEIs: AUTHORIZED_IMEIS,
    cycleNumbers: cycles.map(c => c.cycle_number).sort((a, b) => b - a),
  };
};