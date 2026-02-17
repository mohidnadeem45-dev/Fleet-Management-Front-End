import { Shield, MapPin, Map, Truck, Package, Bell as BellIcon, Menu, Search, SlidersHorizontal, Circle, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { BottomTab } from './BottomTab';
import { useState } from 'react';

export function VehiclesScreen() {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState({
    moving: true,
    stopped: true,
    offline: true,
  });

  const allVehicles = [
    { id: 1, name: 'TR-2847', plate: 'ABC 1234', status: 'Moving', speed: 62, location: 'Los Angeles, CA', color: 'emerald' },
    { id: 2, name: 'TR-1045', plate: 'XYZ 5678', status: 'Stopped', speed: 0, location: 'San Diego, CA', color: 'yellow' },
    { id: 3, name: 'TR-3921', plate: 'LMN 9012', status: 'Moving', speed: 45, location: 'San Francisco, CA', color: 'emerald' },
    { id: 4, name: 'TR-5634', plate: 'DEF 3456', status: 'Offline', speed: 0, location: 'Sacramento, CA', color: 'red' },
    { id: 5, name: 'TR-7182', plate: 'GHI 7890', status: 'Moving', speed: 58, location: 'Oakland, CA', color: 'emerald' },
    { id: 6, name: 'TR-9341', plate: 'JKL 2345', status: 'Stopped', speed: 0, location: 'Fresno, CA', color: 'yellow' },
  ];

  // Filter vehicles based on search and status filters
  const vehicles = allVehicles.filter(vehicle => {
    const matchesSearch = searchQuery === '' || 
      vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.plate.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      (statusFilter.moving && vehicle.status === 'Moving') ||
      (statusFilter.stopped && vehicle.status === 'Stopped') ||
      (statusFilter.offline && vehicle.status === 'Offline');
    
    return matchesSearch && matchesStatus;
  });

  const movingCount = vehicles.filter(v => v.status === 'Moving').length;
  const stoppedCount = vehicles.filter(v => v.status === 'Stopped').length;
  const offlineCount = vehicles.filter(v => v.status === 'Offline').length;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-vehicles" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-vehicles)" />
        </svg>
      </div>

      {/* Top Header - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-3 px-6 bg-gradient-to-b from-[#0a1628] to-transparent flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="relative w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] rounded-full flex items-center justify-center border border-white/10 shadow-lg">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/10 to-transparent" />
            <div className="relative flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-400 absolute" strokeWidth={1.5} />
              <MapPin className="w-3 h-3 text-blue-300 relative z-10 translate-y-0.5" strokeWidth={2} fill="currentColor" />
            </div>
          </div>
          <h1 className="text-lg text-white absolute left-1/2 transform -translate-x-1/2">
            Vehicles
          </h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/alerts')}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors relative min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <BellIcon className="w-6 h-6 text-white/80" />
            <div className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </div>
          </motion.button>
        </div>

        {/* Search + Filter Row */}
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
            <input
              type="text"
              placeholder="Search vehicle / plate…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/40 py-3 pl-11 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilters(true)}
            className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <SlidersHorizontal className="w-5 h-5 text-white/80" />
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Bar - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 px-6 pb-4 flex-shrink-0"
      >
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center gap-2">
            <Circle className="w-2 h-2 text-emerald-400 fill-emerald-400" />
            <span className="text-sm text-white">{movingCount} Moving</span>
          </div>
          <div className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center gap-2">
            <Circle className="w-2 h-2 text-yellow-400 fill-yellow-400" />
            <span className="text-sm text-white">{stoppedCount} Stopped</span>
          </div>
          <div className="flex-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center gap-2">
            <Circle className="w-2 h-2 text-red-400 fill-red-400" />
            <span className="text-sm text-white">{offlineCount} Offline</span>
          </div>
        </div>
      </motion.div>

      {/* Vehicle List */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-24">
        {vehicles.length > 0 ? (
          <div className="space-y-3">
            {vehicles.map((vehicle, index) => (
              <motion.button
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-${vehicle.color}-500/20 rounded-xl`}>
                    <Truck className={`w-6 h-6 text-${vehicle.color}-400`} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-base text-white">{vehicle.name}</p>
                      <Circle className={`w-2 h-2 text-${vehicle.color}-400 fill-${vehicle.color}-400`} />
                    </div>
                    <p className="text-xs text-white/50 mb-1">{vehicle.plate}</p>
                    <p className="text-xs text-white/60">{vehicle.location}</p>
                  </div>
                  <div className="text-right">
                    {vehicle.speed > 0 ? (
                      <>
                        <p className="text-lg text-white mb-1">{vehicle.speed}</p>
                        <p className="text-xs text-white/50">km/h</p>
                      </>
                    ) : (
                      <p className="text-sm text-white/50">{vehicle.status}</p>
                    )}
                    <ChevronRight className="w-5 h-5 text-white/40 mt-1" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <Truck className="w-12 h-12 text-white/20 mb-4" />
            <p className="text-white/60 text-center">No vehicles found</p>
            <p className="text-white/40 text-sm text-center mt-1">Try adjusting your search or filters</p>
          </motion.div>
        )}
      </div>

      {/* Bottom Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="absolute bottom-0 left-0 right-0 z-30 bg-[#0a1628]/95 backdrop-blur-xl border-t border-white/10 rounded-t-3xl shadow-2xl px-2 pb-6 pt-2"
      >
        <div className="flex items-center justify-around">
          <BottomTab
            icon={<Map className="w-5 h-5" />}
            label="Map"
            onClick={() => navigate('/map')}
          />
          <BottomTab
            icon={<Truck className="w-5 h-5" />}
            label="Vehicles"
            active={true}
          />
          <BottomTab
            icon={<Package className="w-5 h-5" />}
            label="Shipments"
            onClick={() => navigate('/shipments')}
          />
          <BottomTab
            icon={<BellIcon className="w-5 h-5" />}
            label="Alerts"
            badge={3}
            onClick={() => navigate('/alerts')}
          />
          <BottomTab
            icon={<Menu className="w-5 h-5" />}
            label="More"
            onClick={() => navigate('/more')}
          />
        </div>
      </motion.div>

      {/* Filters Overlay */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilters(false)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-50 bg-[#0a1628] border-t border-white/10 rounded-t-3xl p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg text-white">Vehicle Filters</h3>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setStatusFilter({ moving: true, stopped: true, offline: true });
                  }}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  Reset
                </motion.button>
              </div>
              <div className="space-y-4 mb-6">
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Circle className="w-3 h-3 text-emerald-400 fill-emerald-400" />
                    <span className="text-white">Show Moving</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={statusFilter.moving}
                    onChange={(e) => setStatusFilter({ ...statusFilter, moving: e.target.checked })}
                    className="w-5 h-5 rounded accent-blue-500"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Circle className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-white">Show Stopped</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={statusFilter.stopped}
                    onChange={(e) => setStatusFilter({ ...statusFilter, stopped: e.target.checked })}
                    className="w-5 h-5 rounded accent-blue-500"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Circle className="w-3 h-3 text-red-400 fill-red-400" />
                    <span className="text-white">Show Offline</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={statusFilter.offline}
                    onChange={(e) => setStatusFilter({ ...statusFilter, offline: e.target.checked })}
                    className="w-5 h-5 rounded accent-blue-500"
                  />
                </label>
              </div>
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowFilters(false)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 rounded-xl shadow-lg transition-colors"
              >
                Apply Filters
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}