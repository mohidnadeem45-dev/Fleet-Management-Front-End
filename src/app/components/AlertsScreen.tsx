import { Shield, MapPin, Map, Truck, Package, Bell as BellIcon, Menu, AlertTriangle, AlertCircle, Info, CheckCircle, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { BottomTab } from './BottomTab';
import { useState } from 'react';

export function AlertsScreen() {
  const navigate = useNavigate();
  const [showClearModal, setShowClearModal] = useState(false);
  const [showActionsMenu, setShowActionsMenu] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');

  const allAlerts = [
    { 
      id: 1, 
      type: 'warning', 
      title: 'Shipment SH-1923 delayed', 
      message: 'Expected arrival postponed by 2 hours', 
      time: '12 min ago', 
      icon: AlertTriangle, 
      color: 'orange',
      relatedType: 'shipment',
      relatedId: '1923'
    },
    { 
      id: 2, 
      type: 'critical', 
      title: 'Vehicle TR-5634 offline', 
      message: 'No GPS signal for 15 minutes', 
      time: '15 min ago', 
      icon: AlertCircle, 
      color: 'red',
      relatedType: 'vehicle',
      relatedId: '4'
    },
    { 
      id: 3, 
      type: 'info', 
      title: 'Customs clearance approved', 
      message: 'SH-2847 cleared at checkpoint', 
      time: '28 min ago', 
      icon: CheckCircle, 
      color: 'emerald',
      relatedType: 'shipment',
      relatedId: '2'
    },
    { 
      id: 4, 
      type: 'info', 
      title: 'Maintenance due', 
      message: 'TR-2847 requires service in 500km', 
      time: '1 hour ago', 
      icon: Info, 
      color: 'blue',
      relatedType: 'vehicle',
      relatedId: '1'
    },
    { 
      id: 5, 
      type: 'warning', 
      title: 'Speed limit exceeded', 
      message: 'TR-1045 exceeded 80 km/h', 
      time: '2 hours ago', 
      icon: AlertTriangle, 
      color: 'orange',
      relatedType: 'vehicle',
      relatedId: '2'
    },
  ];

  // Filter alerts based on active filter
  const alerts = activeFilter === 'all' 
    ? allAlerts 
    : allAlerts.filter(alert => alert.type === activeFilter);

  const criticalCount = allAlerts.filter(a => a.type === 'critical').length;
  const warningCount = allAlerts.filter(a => a.type === 'warning').length;
  const infoCount = allAlerts.filter(a => a.type === 'info').length;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-alerts" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-alerts)" />
        </svg>
      </div>

      {/* Top Header - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6 bg-gradient-to-b from-[#0a1628] to-transparent"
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
            Alerts
          </h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowClearModal(true)}
            className="text-sm text-blue-400 hover:text-blue-300 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            Clear All
          </motion.button>
        </div>
      </motion.div>

      {/* Stats Bar - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 px-6 pb-4"
      >
        <div className="grid grid-cols-4 gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter('all')}
            className={`backdrop-blur-sm border rounded-xl p-3 text-center hover:bg-white/10 transition-all min-h-[60px] ${
              activeFilter === 'all' 
                ? 'bg-blue-500/20 border-blue-500/50' 
                : 'bg-white/5 border-white/10'
            }`}
          >
            <p className="text-xl text-white mb-1">{allAlerts.length}</p>
            <p className="text-xs text-white/60">All</p>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter('critical')}
            className={`backdrop-blur-sm border rounded-xl p-3 text-center hover:bg-white/10 transition-all min-h-[60px] ${
              activeFilter === 'critical' 
                ? 'bg-red-500/20 border-red-500/50' 
                : 'bg-white/5 border-white/10'
            }`}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <AlertCircle className="w-3 h-3 text-red-400" />
              <p className="text-xl text-red-400">{criticalCount}</p>
            </div>
            <p className="text-xs text-white/60">Critical</p>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter('warning')}
            className={`backdrop-blur-sm border rounded-xl p-3 text-center hover:bg-white/10 transition-all min-h-[60px] ${
              activeFilter === 'warning' 
                ? 'bg-orange-500/20 border-orange-500/50' 
                : 'bg-white/5 border-white/10'
            }`}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <AlertTriangle className="w-3 h-3 text-orange-400" />
              <p className="text-xl text-orange-400">{warningCount}</p>
            </div>
            <p className="text-xs text-white/60">Warning</p>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter('info')}
            className={`backdrop-blur-sm border rounded-xl p-3 text-center hover:bg-white/10 transition-all min-h-[60px] ${
              activeFilter === 'info' 
                ? 'bg-blue-500/20 border-blue-500/50' 
                : 'bg-white/5 border-white/10'
            }`}
          >
            <div className="flex items-center justify-center gap-1 mb-1">
              <Info className="w-3 h-3 text-blue-400" />
              <p className="text-xl text-blue-400">{infoCount}</p>
            </div>
            <p className="text-xs text-white/60">Info</p>
          </motion.button>
        </div>
      </motion.div>

      {/* Alerts List - Scrollable */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-24">
        {alerts.length > 0 ? (
          <div className="space-y-3">
            {alerts.map((alert, index) => {
              const Icon = alert.icon;
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="relative"
                >
                  <div
                    onClick={() => navigate(`/alert/${alert.id}`, { 
                      state: { 
                        alertData: {
                          id: alert.id,
                          type: alert.type,
                          title: alert.title,
                          message: alert.message,
                          time: alert.time,
                          color: alert.color,
                          relatedType: alert.relatedType,
                          relatedId: alert.relatedId
                        }
                      } 
                    })}
                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`p-2 bg-${alert.color}-500/20 rounded-lg flex-shrink-0`}>
                        <Icon className={`w-5 h-5 text-${alert.color}-400`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white mb-1">{alert.title}</p>
                        <p className="text-xs text-white/60 mb-2">{alert.message}</p>
                        <p className="text-xs text-white/40">{alert.time}</p>
                      </div>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setShowActionsMenu(alert.id);
                        }}
                        className="text-white/40 hover:text-white/60 transition-colors p-2 -mr-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <BellIcon className="w-12 h-12 text-white/20 mb-4" />
            <p className="text-white/60 text-center">No alerts</p>
            <p className="text-white/40 text-sm text-center mt-1">You're all caught up</p>
          </motion.div>
        )}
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
            onClick={() => navigate('/shipments')}
          />
          <BottomTab
            icon={<BellIcon className="w-5 h-5" />}
            label="Alerts"
            badge={alerts.length}
            active={true}
          />
          <BottomTab
            icon={<Menu className="w-5 h-5" />}
            label="More"
            onClick={() => navigate('/more')}
          />
        </div>
      </motion.div>

      {/* Clear All Modal */}
      <AnimatePresence>
        {showClearModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowClearModal(false)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-[#0a1628] border border-white/10 rounded-2xl p-6 w-[calc(100%-48px)] max-w-sm"
            >
              <h3 className="text-lg text-white mb-2">Clear all alerts?</h3>
              <p className="text-sm text-white/60 mb-6">This will clear all alerts for this company.</p>
              <div className="flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowClearModal(false)}
                  className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/10"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowClearModal(false);
                    setActiveFilter('all');
                    // In a real app, would clear alerts here
                  }}
                  className="flex-1 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition-colors"
                >
                  Clear
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Alert Actions Menu */}
      <AnimatePresence>
        {showActionsMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowActionsMenu(null)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-50 bg-[#0a1628] border-t border-white/10 rounded-t-3xl p-6"
            >
              <h3 className="text-lg text-white mb-4">Alert Actions</h3>
              <div className="space-y-2">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowActionsMenu(null);
                    // Mark as read
                  }}
                  className="w-full bg-white/5 border border-white/10 text-white py-3 rounded-xl hover:bg-white/10 transition-all text-left px-4"
                >
                  Mark as Read
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setShowActionsMenu(null);
                    // Mute similar alerts
                  }}
                  className="w-full bg-white/5 border border-white/10 text-white py-3 rounded-xl hover:bg-white/10 transition-all text-left px-4"
                >
                  Mute similar alerts
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const alert = allAlerts.find(a => a.id === showActionsMenu);
                    setShowActionsMenu(null);
                    if (alert) {
                      navigate(`/alert/${showActionsMenu}`, { 
                        state: { 
                          alertData: {
                            id: alert.id,
                            type: alert.type,
                            title: alert.title,
                            message: alert.message,
                            time: alert.time,
                            color: alert.color,
                            relatedType: alert.relatedType,
                            relatedId: alert.relatedId
                          }
                        } 
                      });
                    }
                  }}
                  className="w-full bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition-all"
                >
                  View details
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}