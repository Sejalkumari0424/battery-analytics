import { format, parseISO } from 'date-fns';

export const formatDateTime = (dateString) => {
  try {
    return format(parseISO(dateString), 'MMM dd, yyyy HH:mm');
  } catch (error) {
    return dateString;
  }
};

export const formatDuration = (hours) => {
  if (!hours) return 'N/A';
  
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
};

export const processTemperatureDistribution = (tempDist, samplingRate = '5deg') => {
  const key = `temperature_dist_${samplingRate}`;
  const distribution = tempDist?.[key] || {};
  
  return Object.entries(distribution).map(([range, minutes]) => ({
    range,
    minutes: parseFloat(minutes) || 0,
    percentage: 0 // Will be calculated after we have total
  })).sort((a, b) => {
    // Sort by temperature range start
    const aStart = parseInt(a.range.split('-')[0]);
    const bStart = parseInt(b.range.split('-')[0]);
    return aStart - bStart;
  });
};

export const calculateTemperaturePercentages = (tempData) => {
  const totalMinutes = tempData.reduce((sum, item) => sum + item.minutes, 0);
  
  return tempData.map(item => ({
    ...item,
    percentage: totalMinutes > 0 ? (item.minutes / totalMinutes) * 100 : 0
  }));
};

export const getHealthStatus = (soh) => {
  if (soh >= 90) return { status: 'Excellent', color: 'text-green-600', bgColor: 'bg-green-50' };
  if (soh >= 80) return { status: 'Good', color: 'text-blue-600', bgColor: 'bg-blue-50' };
  if (soh >= 70) return { status: 'Fair', color: 'text-yellow-600', bgColor: 'bg-yellow-50' };
  if (soh >= 60) return { status: 'Poor', color: 'text-orange-600', bgColor: 'bg-orange-50' };
  return { status: 'Critical', color: 'text-red-600', bgColor: 'bg-red-50' };
};

export const getAlertSeverity = (alerts) => {
  if (!alerts) return { level: 'none', color: 'text-green-600' };
  
  const warnings = alerts.warnings || [];
  const protections = alerts.protections || [];
  
  if (protections.length > 0) {
    return { level: 'critical', color: 'text-red-600', count: protections.length };
  }
  
  if (warnings.length > 0) {
    return { level: 'warning', color: 'text-yellow-600', count: warnings.length };
  }
  
  return { level: 'none', color: 'text-green-600', count: 0 };
};

export const calculateTrends = (cycles) => {
  if (!cycles || cycles.length < 2) return null;
  
  // Sort cycles by cycle number
  const sortedCycles = [...cycles].sort((a, b) => a.cycle_number - b.cycle_number);
  
  const trends = {
    soh: {
      start: null,
      end: null,
      change: 0,
      trend: 'stable'
    },
    avgTemperature: {
      recent: 0,
      trend: 'stable'
    },
    chargingEfficiency: {
      recent: 0,
      trend: 'stable'
    }
  };
  
  // SOH trend calculation
  const cyclesWithSOH = sortedCycles.filter(c => c.soh_drop !== null && c.soh_drop !== undefined);
  if (cyclesWithSOH.length >= 2) {
    // Assuming we start at 100% and subtract soh_drop for each cycle
    let currentSOH = 100;
    const sohHistory = [];
    
    cyclesWithSOH.forEach(cycle => {
      currentSOH -= (cycle.soh_drop || 0);
      sohHistory.push(currentSOH);
    });
    
    trends.soh.start = sohHistory[0];
    trends.soh.end = sohHistory[sohHistory.length - 1];
    trends.soh.change = trends.soh.end - trends.soh.start;
    trends.soh.trend = trends.soh.change < -5 ? 'declining' : 
                      trends.soh.change < -1 ? 'slight_decline' : 'stable';
  }
  
  // Temperature trend (last 10 cycles vs previous 10)
  const recentCycles = sortedCycles.slice(-10);
  const previousCycles = sortedCycles.slice(-20, -10);
  
  if (recentCycles.length > 0) {
    trends.avgTemperature.recent = recentCycles.reduce((sum, c) => 
      sum + (c.average_temperature || 0), 0) / recentCycles.length;
      
    if (previousCycles.length > 0) {
      const previousAvg = previousCycles.reduce((sum, c) => 
        sum + (c.average_temperature || 0), 0) / previousCycles.length;
      const tempChange = trends.avgTemperature.recent - previousAvg;
      
      trends.avgTemperature.trend = tempChange > 2 ? 'increasing' : 
                                   tempChange < -2 ? 'decreasing' : 'stable';
    }
  }
  
  return trends;
};

export const formatMetricValue = (value, unit = '', decimals = 1) => {
  if (value === null || value === undefined) return 'N/A';
  
  const numValue = parseFloat(value);
  if (isNaN(numValue)) return 'N/A';
  
  return `${numValue.toFixed(decimals)}${unit}`;
};