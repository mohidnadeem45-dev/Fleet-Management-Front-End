import { Shield, MapPin, Menu, Bell, TrendingUp, Truck, Package, AlertCircle, Map, BarChart3, ChevronRight, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { BottomTab } from './BottomTab';

export function DashboardScreen() {
  const navigate = useNavigate();

  const kpiCards = [
    { label: 'Active Vehicles', value: '28', icon: Truck, color: 'blue', route: '/vehicles' },
    { label: 'In Transit', value: '42', icon: Package, color: 'emerald', route: '/shipments' },
    { label: 'Active Alerts', value: '3', icon: AlertCircle, color: 'orange', route: '/alerts' },
    { label: 'On-Time Rate', value: '94%', icon: TrendingUp, color: 'purple', route: '/vehicles' },
  ];

  const recentActivities = [
    { id: 1, title: 'Vehicle TR-2847 cleared customs', time: '5 min ago', status: 'success', route: '/vehicle/1' },
    { id: 2, title: 'Shipment SH-1923 delayed', time: '12 min ago', status: 'warning', route: '/shipments' },
    { id: 3, title: 'Vehicle TR-1045 departed checkpoint', time: '28 min ago', status: 'info', route: '/vehicle/2' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-dashboard" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-dashboard)" />
        </svg>
      </div>

      {/* Fixed Top Bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-30 pt-12 pb-4 px-6 bg-gradient-to-b from-[#0a1628] to-[#0a1628]/80 backdrop-blur-lg border-b border-white/10"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] rounded-xl flex items-center justify-center border border-white/10">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-400/10 to-transparent" />
              <div className="relative flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-400 absolute" strokeWidth={1.5} />
                <MapPin className="w-3 h-3 text-blue-300 relative z-10 translate-y-0.5" strokeWidth={2} fill="currentColor" />
              </div>
            </div>
            <div>
              <h2 className="text-lg text-white">TrackSure</h2>
              <p className="text-xs text-white/50">Fleet Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => navigate('/alerts')}
              className="p-2 hover:bg-white/5 rounded-xl transition-colors relative"
            >
              <Bell className="w-6 h-6 text-white/80" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button 
              onClick={() => navigate('/more')}
              className="p-2 hover:bg-white/5 rounded-xl transition-colors"
            >
              <Menu className="w-6 h-6 text-white/80" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Scrollable Content Area */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-6">
        {/* KPI Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 gap-4 mt-6 mb-6"
        >
          {kpiCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.button
                key={card.label}
                onClick={() => navigate(card.route)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 hover:bg-white/10 transition-all shadow-lg"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={`p-2 bg-${card.color}-500/20 rounded-lg`}>
                    <Icon className={`w-5 h-5 text-${card.color}-400`} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-white mb-1">{card.value}</p>
                <p className="text-xs text-white/60 text-left">{card.label}</p>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-6"
        >
          <h3 className="text-white mb-3 text-lg">Recent Activity</h3>
          <div className="space-y-3">
            {recentActivities.map((activity, index) => (
              <motion.button
                key={activity.id}
                onClick={() => navigate(activity.route)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-center justify-between hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      activity.status === 'success'
                        ? 'bg-emerald-400'
                        : activity.status === 'warning'
                        ? 'bg-orange-400'
                        : 'bg-blue-400'
                    }`}
                  />
                  <div className="flex-1 text-left">
                    <p className="text-sm text-white mb-1">{activity.title}</p>
                    <p className="text-xs text-white/50">{activity.time}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Live Map Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-24"
        >
          <h3 className="text-white mb-3 text-lg">Live Map</h3>
          <motion.button
            onClick={() => navigate('/map')}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all relative overflow-hidden"
          >
            {/* Map Background */}
            <div className="absolute inset-0 bg-[#0d1f2d]">
              <svg className="absolute inset-0 w-full h-full opacity-10">
                <defs>
                  <pattern id="preview-map-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#3b5a7d" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#preview-map-grid)" />
              </svg>
              
              {/* Vehicle Pins Preview */}
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
              <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-yellow-400 rounded-full" />
              <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-48 flex flex-col items-center justify-center">
              <Map className="w-12 h-12 text-blue-400 mb-3" />
              <div className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg flex items-center gap-2 shadow-lg shadow-blue-500/30 transition-colors">
                <span className="text-sm text-white">Open Live Map</span>
                <ExternalLink className="w-4 h-4 text-white" />
              </div>
            </div>
          </motion.button>
        </motion.div>
      </div>

      {/* Fixed Bottom Tab Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="absolute bottom-0 left-0 right-0 z-30 bg-[#0a1628]/95 backdrop-blur-xl border-t border-white/10 rounded-t-3xl shadow-2xl px-2 pb-6 pt-2"
      >
        <div className="flex items-center justify-around">
          <BottomTab
            icon={<Truck className="w-5 h-5" />}
            label="Fleet"
            active={true}
          />
          <BottomTab
            icon={<Package className="w-5 h-5" />}
            label="Cargo"
            onClick={() => navigate('/shipments')}
          />
          <BottomTab
            icon={<BarChart3 className="w-5 h-5" />}
            label="Analytics"
            onClick={() => navigate('/vehicles')}
          />
          <BottomTab
            icon={<Menu className="w-5 h-5" />}
            label="More"
            onClick={() => navigate('/more')}
          />
        </div>
      </motion.div>
    </div>
  );
}