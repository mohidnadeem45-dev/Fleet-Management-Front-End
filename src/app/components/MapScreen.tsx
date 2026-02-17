import { Shield, MapPin, Map, Truck, Package, Bell as BellIcon, Menu, Search, SlidersHorizontal, Navigation, Layers, Circle } from 'lucide-react';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { BottomTab } from './BottomTab';
import { useState } from 'react';

export function MapScreen() {
  const navigate = useNavigate();
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 200], [1, 0.5]);

  const vehicles = [
    { id: 1, name: 'TR-2847', plate: 'ABC 1234', status: 'Moving', speed: 62, lastUpdate: '10s ago', color: 'emerald', x: 25, y: 30 },
    { id: 2, name: 'TR-1045', plate: 'XYZ 5678', status: 'Stopped', speed: 0, lastUpdate: '2m ago', color: 'yellow', x: 65, y: 45 },
    { id: 3, name: 'TR-3921', plate: 'LMN 9012', status: 'Moving', speed: 45, lastUpdate: '5s ago', color: 'emerald', x: 40, y: 60 },
    { id: 4, name: 'TR-5634', plate: 'DEF 3456', status: 'Offline', speed: 0, lastUpdate: '15m ago', color: 'red', x: 75, y: 35 },
    { id: 5, name: 'TR-7182', plate: 'GHI 7890', status: 'Moving', speed: 58, lastUpdate: '3s ago', color: 'emerald', x: 50, y: 50 },
    { id: 6, name: 'TR-9341', plate: 'JKL 2345', status: 'Stopped', speed: 0, lastUpdate: '5m ago', color: 'yellow', x: 30, y: 70 },
    { id: 7, name: 'TR-2156', plate: 'MNO 6789', status: 'Moving', speed: 71, lastUpdate: '8s ago', color: 'emerald', x: 80, y: 55 },
    { id: 8, name: 'TR-4483', plate: 'PQR 3456', status: 'Stopped', speed: 0, lastUpdate: '1m ago', color: 'yellow', x: 45, y: 40 },
  ];

  const displayedVehicles = sheetExpanded ? vehicles : vehicles.slice(0, 3);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-map" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-map)" />
        </svg>
      </div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-30 pt-12 pb-3 px-6 bg-gradient-to-b from-[#0a1628] to-transparent"
      >
        <div className="flex items-center justify-between mb-4">
          {/* Company Logo - tappable */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/more')}
            className="relative w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] rounded-full flex items-center justify-center border border-white/10 shadow-lg"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/10 to-transparent" />
            <div className="relative flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-400 absolute" strokeWidth={1.5} />
              <MapPin className="w-3 h-3 text-blue-300 relative z-10 translate-y-0.5" strokeWidth={2} fill="currentColor" />
            </div>
          </motion.button>

          {/* Title */}
          <h1 className="text-lg text-white absolute left-1/2 transform -translate-x-1/2">
            Live Map
          </h1>

          {/* Notification Bell - tappable */}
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
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/vehicle-search')}
            className="flex-1 relative"
          >
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
            <input
              type="text"
              placeholder="Search vehicle / plate…"
              readOnly
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/40 py-3 pl-11 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
            />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilters(true)}
            className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <SlidersHorizontal className="w-5 h-5 text-white/80" />
          </motion.button>
        </div>
      </motion.div>

      {/* Map Area */}
      <div className="relative h-full">
        {/* Dark Map Placeholder */}
        <div className="absolute inset-0 bg-[#0d1f2d] overflow-hidden">
          {/* Map Grid Pattern */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            <defs>
              <pattern id="map-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#3b5a7d" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#map-grid)" />
          </svg>

          {/* Route Lines */}
          <svg className="absolute inset-0 w-full h-full">
            <path
              d="M 50 200 Q 150 150, 250 200 T 350 250"
              stroke="#60a5fa"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              opacity="0.3"
            />
            <path
              d="M 100 400 Q 200 350, 280 380"
              stroke="#60a5fa"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,5"
              opacity="0.3"
            />
          </svg>

          {/* Vehicle Pins - all tappable */}
          {vehicles.slice(0, 4).map((vehicle, index) => (
            <motion.button
              key={vehicle.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileTap={{ scale: 1.2 }}
              onClick={() => setSelectedVehicle(vehicle.id)}
              className={`absolute top-[${vehicle.y}%] left-[${vehicle.x}%] transform -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center`}
              style={{ top: `${vehicle.y}%`, left: `${vehicle.x}%` }}
            >
              <div className="relative">
                <div className={`absolute inset-0 bg-${vehicle.color}-400 rounded-full blur-xl opacity-50 ${vehicle.status === 'Moving' ? 'animate-pulse' : ''}`} />
                <div className={`relative bg-${vehicle.color}-500 p-2 rounded-full shadow-lg ${vehicle.status === 'Offline' ? 'opacity-60' : ''}`}>
                  <Truck className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Status Legend */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 }}
          className="absolute top-6 left-6 z-20 bg-[#0a1628]/90 backdrop-blur-lg border border-white/10 rounded-2xl p-3 shadow-xl"
        >
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Circle className="w-3 h-3 text-emerald-400 fill-emerald-400" />
              <span className="text-xs text-white/80">Moving</span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs text-white/80">Stopped</span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="w-3 h-3 text-red-400 fill-red-400" />
              <span className="text-xs text-white/80">Offline</span>
            </div>
          </div>
        </motion.div>

        {/* Floating Action Button */}
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8 }}
          whileTap={{ scale: 0.9 }}
          className="absolute bottom-40 right-6 z-20 bg-blue-500 hover:bg-blue-600 p-4 rounded-full shadow-xl shadow-blue-500/30 transition-colors min-w-[56px] min-h-[56px] flex items-center justify-center"
        >
          <Navigation className="w-6 h-6 text-white" />
        </motion.button>
      </div>

      {/* Bottom Sheet - Vehicle List */}
      <motion.div
        animate={{
          height: sheetExpanded ? '60%' : 'auto',
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="absolute bottom-20 left-0 right-0 z-20 bg-[#0a1628]/95 backdrop-blur-xl border-t border-white/10 rounded-t-3xl shadow-2xl overflow-hidden"
      >
        {/* Handle Bar - tappable */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setSheetExpanded(!sheetExpanded)}
          className="w-full flex justify-center pt-3 pb-2"
        >
          <div className="w-12 h-1 bg-white/30 rounded-full" />
        </motion.button>

        {/* Content */}
        <div className="px-6 pb-4 overflow-y-auto" style={{ maxHeight: sheetExpanded ? 'calc(60vh - 100px)' : 'auto' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white">Nearby Vehicles</h3>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/vehicles')}
              className="text-xs text-white/50 hover:text-white/80 transition-colors"
            >
              {vehicles.length} active
            </motion.button>
          </div>

          {/* Search in expanded state */}
          {sheetExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4"
            >
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search in list…"
                  className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/40 py-2.5 pl-10 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>
            </motion.div>
          )}

          {/* Vehicle List */}
          <div className="space-y-3">
            {displayedVehicles.map((vehicle) => (
              <motion.button
                key={vehicle.id}
                onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all min-h-[60px]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 bg-${vehicle.color}-500/20 rounded-lg`}>
                      <Truck className={`w-5 h-5 text-${vehicle.color}-400`} />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-white">{vehicle.name}</p>
                      <p className="text-xs text-white/50">{vehicle.plate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 mb-1">
                      <Circle className={`w-2 h-2 text-${vehicle.color}-400 fill-${vehicle.color}-400`} />
                      <span className="text-xs text-white/80">{vehicle.status}</span>
                    </div>
                    <p className="text-xs text-white/50">
                      {vehicle.speed > 0 ? `${vehicle.speed} km/h` : vehicle.lastUpdate}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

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
            active={true}
          />
          <BottomTab
            icon={<Truck className="w-5 h-5" />}
            label="Vehicles"
            onClick={() => navigate('/vehicles')}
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

      {/* Map Filters Overlay */}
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
                <h3 className="text-lg text-white">Map Filters</h3>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowFilters(false)}
                  className="text-sm text-blue-400"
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
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                </label>
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Circle className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    <span className="text-white">Show Stopped</span>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                </label>
                <label className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Circle className="w-3 h-3 text-red-400 fill-red-400" />
                    <span className="text-white">Show Offline</span>
                  </div>
                  <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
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

      {/* Vehicle Quick Card Overlay */}
      <AnimatePresence>
        {selectedVehicle && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedVehicle(null)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-50 bg-[#0a1628] border-t border-white/10 rounded-t-3xl p-6"
            >
              {(() => {
                const vehicle = vehicles.find(v => v.id === selectedVehicle);
                if (!vehicle) return null;
                return (
                  <>
                    <div className="flex items-start gap-4 mb-6">
                      <div className={`p-3 bg-${vehicle.color}-500/20 rounded-xl`}>
                        <Truck className={`w-6 h-6 text-${vehicle.color}-400`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl text-white mb-1">{vehicle.name}</h3>
                        <p className="text-sm text-white/60 mb-2">{vehicle.plate}</p>
                        <div className="flex items-center gap-2">
                          <Circle className={`w-2 h-2 text-${vehicle.color}-400 fill-${vehicle.color}-400`} />
                          <span className="text-sm text-white/80">{vehicle.status}</span>
                          {vehicle.speed > 0 && (
                            <span className="text-sm text-white/60 ml-2">{vehicle.speed} km/h</span>
                          )}
                        </div>
                        <p className="text-xs text-white/40 mt-1">Updated {vehicle.lastUpdate}</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setSelectedVehicle(null);
                          navigate(`/vehicle/${vehicle.id}`);
                        }}
                        className="bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors"
                      >
                        View Details
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setSelectedVehicle(null);
                          navigate(`/playback/${vehicle.id}`);
                        }}
                        className="bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl transition-colors border border-white/10"
                      >
                        Playback
                      </motion.button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}