import { Shield, MapPin, Map, Truck, Package, Bell as BellIcon, Menu, Search, SlidersHorizontal, ChevronRight, MapPinned, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { BottomTab } from './BottomTab';
import { useState } from 'react';

export function ShipmentsScreen() {
  const navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [statusFilter, setStatusFilter] = useState({
    inTransit: true,
    onHold: true,
    delivered: true,
    pending: true,
  });

  const allShipments = [
    { id: 1, code: 'SH-1923', status: 'In Transit', origin: 'Los Angeles', destination: 'New York', progress: 65, color: 'blue' },
    { id: 2, code: 'SH-2847', status: 'Customs Hold', origin: 'San Francisco', destination: 'Tokyo', progress: 45, color: 'orange' },
    { id: 3, code: 'SH-3102', status: 'Delivered', origin: 'Chicago', destination: 'Miami', progress: 100, color: 'emerald' },
    { id: 4, code: 'SH-4521', status: 'In Transit', origin: 'Seattle', destination: 'Boston', progress: 30, color: 'blue' },
    { id: 5, code: 'SH-5634', status: 'Pending', origin: 'Dallas', destination: 'Atlanta', progress: 10, color: 'yellow' },
  ];

  // Filter shipments based on status filters
  const shipments = allShipments.filter(shipment => {
    if (shipment.status === 'In Transit' && !statusFilter.inTransit) return false;
    if (shipment.status === 'Customs Hold' && !statusFilter.onHold) return false;
    if (shipment.status === 'Delivered' && !statusFilter.delivered) return false;
    if (shipment.status === 'Pending' && !statusFilter.pending) return false;
    return true;
  });

  const inTransitCount = allShipments.filter(s => s.status === 'In Transit').length;
  const onHoldCount = allShipments.filter(s => s.status === 'Customs Hold').length;
  const deliveredCount = allShipments.filter(s => s.status === 'Delivered').length;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-shipments" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-shipments)" />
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
          <h1 className="text-lg text-white absolute left-1/2 transform -translate-x-1/2">
            Shipments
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
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/shipment-search')}
            className="flex-1 relative"
          >
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
            <input
              type="text"
              placeholder="Search shipment code…"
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

      {/* Stats Bar - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 px-6 pb-4 flex-shrink-0"
      >
        <div className="grid grid-cols-3 gap-3">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setStatusFilter({ inTransit: true, onHold: false, delivered: false, pending: false })}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center hover:bg-white/10 transition-all min-h-[60px]"
          >
            <p className="text-2xl text-blue-400 mb-1">{inTransitCount}</p>
            <p className="text-xs text-white/60">In Transit</p>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setStatusFilter({ inTransit: false, onHold: true, delivered: false, pending: false })}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center hover:bg-white/10 transition-all min-h-[60px]"
          >
            <p className="text-2xl text-orange-400 mb-1">{onHoldCount}</p>
            <p className="text-xs text-white/60">On Hold</p>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setStatusFilter({ inTransit: false, onHold: false, delivered: true, pending: false })}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 text-center hover:bg-white/10 transition-all min-h-[60px]"
          >
            <p className="text-2xl text-emerald-400 mb-1">{deliveredCount}</p>
            <p className="text-xs text-white/60">Delivered</p>
          </motion.button>
        </div>
      </motion.div>

      {/* Shipments List - Scrollable */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-24">
        <div className="space-y-3">
          {shipments.map((shipment, index) => (
            <motion.button
              key={shipment.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              onClick={() => navigate(`/shipment/${shipment.id}`)}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-3 bg-${shipment.color}-500/20 rounded-xl`}>
                    <Package className={`w-5 h-5 text-${shipment.color}-400`} />
                  </div>
                  <div className="text-left">
                    <p className="text-base text-white mb-1">{shipment.code}</p>
                    <span className={`text-xs px-2 py-1 bg-${shipment.color}-500/20 text-${shipment.color}-400 rounded-lg`}>
                      {shipment.status}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40" />
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-xs">
                  <MapPinned className="w-4 h-4 text-white/40" />
                  <span className="text-white/60">{shipment.origin}</span>
                  <span className="text-white/40">→</span>
                  <span className="text-white/60">{shipment.destination}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/50">Progress</span>
                  <span className="text-white/60">{shipment.progress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-${shipment.color}-500 rounded-full transition-all duration-500`}
                    style={{ width: `${shipment.progress}%` }}
                  />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bottom Tab Navigation - Fixed */}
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
            onClick={() => navigate('/vehicles')}
          />
          <BottomTab
            icon={<Package className="w-5 h-5" />}
            label="Shipments"
            active={true}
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

      {/* Shipment Filters Overlay */}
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
                <h3 className="text-lg text-white">Shipment Filters</h3>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setStatusFilter({ inTransit: true, onHold: true, delivered: true, pending: true });
                  }}
                  className="text-sm text-blue-400 hover:text-blue-300"
                >
                  Reset
                </motion.button>
              </div>
              <div className="space-y-4 mb-6">
                <label className="flex items-center justify-between">
                  <span className="text-white">In Transit</span>
                  <input
                    type="checkbox"
                    checked={statusFilter.inTransit}
                    onChange={(e) => setStatusFilter({ ...statusFilter, inTransit: e.target.checked })}
                    className="w-5 h-5 rounded accent-blue-500"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-white">On Hold</span>
                  <input
                    type="checkbox"
                    checked={statusFilter.onHold}
                    onChange={(e) => setStatusFilter({ ...statusFilter, onHold: e.target.checked })}
                    className="w-5 h-5 rounded accent-blue-500"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-white">Delivered</span>
                  <input
                    type="checkbox"
                    checked={statusFilter.delivered}
                    onChange={(e) => setStatusFilter({ ...statusFilter, delivered: e.target.checked })}
                    className="w-5 h-5 rounded accent-blue-500"
                  />
                </label>
                <label className="flex items-center justify-between">
                  <span className="text-white">Pending</span>
                  <input
                    type="checkbox"
                    checked={statusFilter.pending}
                    onChange={(e) => setStatusFilter({ ...statusFilter, pending: e.target.checked })}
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