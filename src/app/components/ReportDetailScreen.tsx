import { ArrowLeft, Calendar, Download, BarChart3, TrendingUp, Clock, MapPin, CheckCircle, AlertTriangle, Car, Package as PackageIcon, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useParams } from 'react-router';
import { useState } from 'react';

export function ReportDetailScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showExportOptions, setShowExportOptions] = useState(false);
  const [dateRange, setDateRange] = useState('Today');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedExportFormat, setSelectedExportFormat] = useState<string | null>(null);

  const handleExport = () => {
    setShowExportOptions(false);
    // Show success message
  };

  // Report-specific content based on ID
  const reportId = Number(id);

  // Daily Mileage Report (ID: 1)
  const dailyMileageData = {
    kpis: [
      { label: 'Total Distance', value: '1,247 km', color: 'blue' },
      { label: 'Avg Speed', value: '62 km/h', color: 'emerald' },
      { label: 'Active Vehicles', value: '18/24', color: 'purple' },
    ],
    vehicles: [
      { id: 'TR-5634', distance: '245 km', trips: 8, hours: '6.2h' },
      { id: 'TR-5821', distance: '198 km', trips: 5, hours: '4.8h' },
      { id: 'TR-6012', distance: '176 km', trips: 6, hours: '5.1h' },
      { id: 'TR-5437', distance: '152 km', trips: 4, hours: '3.9h' },
    ]
  };

  // Weekly Trips Summary (ID: 2)
  const weeklyTripsData = {
    kpis: [
      { label: 'Trips Completed', value: '142', color: 'blue' },
      { label: 'Avg Duration', value: '3.2h', color: 'emerald' },
      { label: 'On-Time Rate', value: '94%', color: 'purple' },
    ],
    recentTrips: [
      { id: 'TR-5634', route: 'Port → Warehouse A', status: 'Completed', duration: '2.5h' },
      { id: 'TR-5821', route: 'Hub → Customer Site', status: 'In Transit', duration: '1.8h' },
      { id: 'TR-6012', route: 'Warehouse B → Port', status: 'Completed', duration: '3.1h' },
    ]
  };

  // Vehicle Utilization (ID: 3)
  const vehicleUtilizationData = {
    kpis: [
      { label: 'Utilization %', value: '78%', color: 'blue' },
      { label: 'Idle Time', value: '22%', color: 'orange' },
      { label: 'Total Run Hours', value: '312h', color: 'emerald' },
    ],
    vehicles: [
      { id: 'TR-5634', utilization: '92%', idle: '8%', hours: '44h' },
      { id: 'TR-5821', utilization: '85%', idle: '15%', hours: '40h' },
      { id: 'TR-6012', utilization: '78%', idle: '22%', hours: '37h' },
      { id: 'TR-5437', utilization: '71%', idle: '29%', hours: '34h' },
    ]
  };

  // Shipment Compliance Summary (ID: 4)
  const complianceData = {
    kpis: [
      { label: 'On-Time %', value: '96%', color: 'emerald' },
      { label: 'Route Deviations', value: '3', color: 'orange' },
      { label: 'Customs Holds', value: '1', color: 'red' },
    ],
    shipments: [
      { id: 'SH-1923', status: 'In Transit', route: 'Port → Warehouse', onTime: true },
      { id: 'SH-1887', status: 'Hold', route: 'Customs → Hub', onTime: false },
      { id: 'SH-1956', status: 'Delivered', route: 'Hub → Customer', onTime: true },
      { id: 'SH-1812', status: 'In Transit', route: 'Port → Customs', onTime: true },
    ]
  };

  // Alerts Summary (ID: 5)
  const alertsData = {
    kpis: [
      { label: 'Critical', value: '4', color: 'red' },
      { label: 'Warnings', value: '12', color: 'orange' },
      { label: 'Resolved', value: '28', color: 'emerald' },
    ],
    categories: [
      { name: 'Overspeed', count: 8, severity: 'warning' },
      { name: 'Offline', count: 3, severity: 'critical' },
      { name: 'Geofence Breach', count: 5, severity: 'warning' },
      { name: 'Tamper Alert', count: 1, severity: 'critical' },
      { name: 'Maintenance Due', count: 7, severity: 'info' },
    ]
  };

  const getReportTitle = () => {
    switch (reportId) {
      case 1: return 'Daily Mileage Report';
      case 2: return 'Weekly Trips Summary';
      case 3: return 'Vehicle Utilization';
      case 4: return 'Shipment Compliance Summary';
      case 5: return 'Alerts Summary';
      default: return 'Report';
    }
  };

  const getDateRangeLabel = () => {
    switch (reportId) {
      case 1: return dateRange; // Today/Yesterday
      case 2: return dateRange === 'Today' ? 'This Week' : dateRange;
      case 3: 
      case 4: 
      case 5: return dateRange === 'Today' ? 'Last 7 Days' : dateRange;
      default: return dateRange;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-report-detail" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-report-detail)" />
        </svg>
      </div>

      {/* Top Header - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6 flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </motion.button>
          <h1 className="text-base text-white absolute left-1/2 transform -translate-x-1/2 max-w-[60%] truncate">
            {getReportTitle()}
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content - Scrollable */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-8">
        {/* Date Range Selector */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowDatePicker(true)}
          className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4 hover:bg-white/10 transition-all"
        >
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">{getDateRangeLabel()}</span>
          </div>
        </motion.button>

        {/* KPI Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-3 gap-2 mb-4"
        >
          {reportId === 1 && dailyMileageData.kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3">
              <p className="text-[10px] text-white/60 mb-1">{kpi.label}</p>
              <p className={`text-base font-semibold text-${kpi.color}-400`}>{kpi.value}</p>
            </div>
          ))}
          {reportId === 2 && weeklyTripsData.kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3">
              <p className="text-[10px] text-white/60 mb-1">{kpi.label}</p>
              <p className={`text-base font-semibold text-${kpi.color}-400`}>{kpi.value}</p>
            </div>
          ))}
          {reportId === 3 && vehicleUtilizationData.kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3">
              <p className="text-[10px] text-white/60 mb-1">{kpi.label}</p>
              <p className={`text-base font-semibold text-${kpi.color}-400`}>{kpi.value}</p>
            </div>
          ))}
          {reportId === 4 && complianceData.kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3">
              <p className="text-[10px] text-white/60 mb-1">{kpi.label}</p>
              <p className={`text-base font-semibold text-${kpi.color}-400`}>{kpi.value}</p>
            </div>
          ))}
          {reportId === 5 && alertsData.kpis.map((kpi, idx) => (
            <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3">
              <p className="text-[10px] text-white/60 mb-1">{kpi.label}</p>
              <p className={`text-base font-semibold text-${kpi.color}-400`}>{kpi.value}</p>
            </div>
          ))}
        </motion.div>

        {/* Chart Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-xs text-white/60 mb-3">
            {reportId === 1 && 'Distance by Hour'}
            {reportId === 2 && 'Trips per Day'}
            {reportId === 3 && 'Utilization Trend'}
            {reportId === 4 && 'Compliance Trend'}
            {reportId === 5 && 'Alerts Over Time'}
          </h3>
          <div className="flex items-center justify-center h-40 bg-white/5 rounded-lg">
            <BarChart3 className="w-12 h-12 text-white/20" />
          </div>
        </motion.div>

        {/* Filter Chips for Vehicle Utilization */}
        {reportId === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex gap-2 mb-4"
          >
            {['All', 'Trucks', 'Cars'].map((filter) => (
              <motion.button
                key={filter}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 rounded-lg text-xs transition-all ${
                  selectedFilter === filter
                    ? 'bg-blue-500 text-white'
                    : 'bg-white/5 text-white/60 border border-white/10'
                }`}
              >
                {filter}
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* Data List - Daily Mileage Vehicles */}
        {reportId === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4"
          >
            <h3 className="text-white mb-3 text-sm">Top Vehicles by Distance</h3>
            <div className="space-y-2">
              {dailyMileageData.vehicles.map((vehicle, idx) => (
                <div key={idx} className="bg-white/5 rounded-lg p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Car className="w-4 h-4 text-blue-400" />
                    <div>
                      <p className="text-white text-sm">{vehicle.id}</p>
                      <p className="text-white/40 text-xs">{vehicle.trips} trips • {vehicle.hours}</p>
                    </div>
                  </div>
                  <p className="text-white font-semibold text-sm">{vehicle.distance}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Data List - Weekly Trips */}
        {reportId === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4"
          >
            <h3 className="text-white mb-3 text-sm">Recent Trips</h3>
            <div className="space-y-2">
              {weeklyTripsData.recentTrips.map((trip, idx) => (
                <div key={idx} className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white text-sm font-semibold">{trip.id}</p>
                    <span className={`px-2 py-1 rounded text-[10px] ${
                      trip.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
                    }`}>
                      {trip.status}
                    </span>
                  </div>
                  <p className="text-white/60 text-xs mb-1">{trip.route}</p>
                  <p className="text-white/40 text-xs">{trip.duration}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Data List - Vehicle Utilization */}
        {reportId === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4"
          >
            <h3 className="text-white mb-3 text-sm">Vehicle Rankings</h3>
            <div className="space-y-2">
              {vehicleUtilizationData.vehicles.map((vehicle, idx) => (
                <div key={idx} className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white text-sm font-semibold">{vehicle.id}</p>
                    <p className="text-emerald-400 text-sm">{vehicle.utilization}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/60">
                    <span>Idle: {vehicle.idle}</span>
                    <span>Run: {vehicle.hours}</span>
                  </div>
                  <div className="w-full bg-white/10 h-1 rounded-full mt-2 overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full" 
                      style={{ width: vehicle.utilization }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Data List - Shipment Compliance */}
        {reportId === 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4"
          >
            <h3 className="text-white mb-3 text-sm">Recent Shipments</h3>
            <div className="space-y-2">
              {complianceData.shipments.map((shipment, idx) => (
                <motion.button
                  key={idx}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/shipment/${shipment.id.split('-')[1]}`)}
                  className="w-full bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white text-sm font-semibold">{shipment.id}</p>
                    <span className={`px-2 py-1 rounded text-[10px] ${
                      shipment.status === 'Delivered' ? 'bg-emerald-500/20 text-emerald-400' :
                      shipment.status === 'Hold' ? 'bg-red-500/20 text-red-400' :
                      'bg-blue-500/20 text-blue-400'
                    }`}>
                      {shipment.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-xs">
                    <MapPin className="w-3 h-3" />
                    <p>{shipment.route}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Data List - Alerts Summary */}
        {reportId === 5 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 mb-4"
          >
            <h3 className="text-white mb-3 text-sm">Alert Categories</h3>
            <div className="space-y-2">
              {alertsData.categories.map((category, idx) => (
                <div key={idx} className="bg-white/5 rounded-lg p-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className={`w-4 h-4 ${
                      category.severity === 'critical' ? 'text-red-400' :
                      category.severity === 'warning' ? 'text-orange-400' :
                      'text-blue-400'
                    }`} />
                    <p className="text-white text-sm">{category.name}</p>
                  </div>
                  <span className="text-white/60 text-sm">{category.count}</span>
                </div>
              ))}
            </div>
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/alerts')}
              className="w-full mt-3 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors text-sm"
            >
              View All Alerts
            </motion.button>
          </motion.div>
        )}

        {/* Export Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowExportOptions(true)}
          className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5 text-blue-400" />
          <span className="text-white text-sm">Export Report</span>
        </motion.button>
      </div>

      {/* Date Picker Bottom Sheet */}
      <AnimatePresence>
        {showDatePicker && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDatePicker(false)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-50 bg-[#0a1628] border-t border-white/10 rounded-t-3xl p-6"
            >
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4" />
              <h3 className="text-lg text-white mb-4">Select Date Range</h3>
              <div className="space-y-2 mb-4">
                {['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Custom'].map((range) => (
                  <motion.button
                    key={range}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setDateRange(range);
                      setShowDatePicker(false);
                    }}
                    className={`w-full py-3 rounded-xl transition-all text-sm ${
                      dateRange === range
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    {range}
                  </motion.button>
                ))}
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowDatePicker(false)}
                className="w-full bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/10"
              >
                Cancel
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Export Options Bottom Sheet */}
      <AnimatePresence>
        {showExportOptions && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowExportOptions(false)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-50 bg-[#0a1628] border-t border-white/10 rounded-t-3xl p-6"
            >
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-4" />
              <h3 className="text-lg text-white mb-2">Export Report</h3>
              <p className="text-sm text-white/60 mb-4">Choose format for {getDateRangeLabel()}</p>
              <div className="space-y-2 mb-4">
                {[
                  { format: 'PDF', icon: '📄', color: 'red' },
                  { format: 'CSV', icon: '📊', color: 'emerald' },
                  { format: 'Excel', icon: '📈', color: 'green' },
                ].map((option) => (
                  <motion.button
                    key={option.format}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedExportFormat(option.format)}
                    className={`w-full py-3 rounded-xl transition-all text-sm flex items-center gap-3 px-4 ${
                      selectedExportFormat === option.format
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="text-xl">{option.icon}</span>
                    <span className="flex-1 text-left">Export as {option.format}</span>
                    {selectedExportFormat === option.format && (
                      <CheckCircle className="w-5 h-5" />
                    )}
                  </motion.button>
                ))}
              </div>
              <div className="flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowExportOptions(false)}
                  className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/10"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={handleExport}
                  disabled={!selectedExportFormat}
                  className="flex-1 bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Generate
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}