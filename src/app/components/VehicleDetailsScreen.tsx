import { ArrowLeft, Truck, MapPin, Clock, Activity, Circle, Navigation, Phone, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router';

export function VehicleDetailsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-vehicle" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-vehicle)" />
        </svg>
      </div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6"
      >
        <div className="flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <h1 className="text-xl text-white absolute left-1/2 transform -translate-x-1/2">
            Vehicle Details
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10 mt-4" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 overflow-y-auto h-full pb-32 px-6">
        {/* Vehicle Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-6"
        >
          <div className="flex items-start gap-4">
            <div className="p-4 bg-emerald-500/20 rounded-2xl">
              <Truck className="w-10 h-10 text-emerald-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl text-white mb-1">TR-2847</h2>
              <p className="text-sm text-white/60 mb-3">ABC 1234</p>
              <div className="flex items-center gap-2">
                <Circle className="w-2 h-2 text-emerald-400 fill-emerald-400" />
                <span className="text-sm text-emerald-400">Moving</span>
                <span className="text-sm text-white/40 ml-2">62 km/h</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <Activity className="w-5 h-5 text-blue-400 mb-2" />
            <p className="text-xl text-white mb-1">328</p>
            <p className="text-xs text-white/50">km today</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <Clock className="w-5 h-5 text-purple-400 mb-2" />
            <p className="text-xl text-white mb-1">6.2h</p>
            <p className="text-xs text-white/50">drive time</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <MapPin className="w-5 h-5 text-emerald-400 mb-2" />
            <p className="text-xl text-white mb-1">12</p>
            <p className="text-xs text-white/50">stops</p>
          </div>
        </motion.div>

        {/* Map Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <h3 className="text-white mb-3">Current Location</h3>
          <div className="bg-[#0d1f2d] border border-white/10 rounded-2xl h-48 flex items-center justify-center relative overflow-hidden">
            <svg className="absolute inset-0 w-full h-full opacity-10">
              <defs>
                <pattern id="mini-map-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#3b5a7d" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mini-map-grid)" />
            </svg>
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-400 rounded-full blur-2xl opacity-50 animate-pulse" />
              <Navigation className="w-8 h-8 text-emerald-400 relative z-10" fill="currentColor" />
            </div>
          </div>
          <p className="text-xs text-white/60 mt-2">
            Sunset Boulevard, Los Angeles, CA
          </p>
        </motion.div>

        {/* Driver Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <h3 className="text-white mb-3">Driver Information</h3>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white">
                  JD
                </div>
                <div>
                  <p className="text-sm text-white">John Doe</p>
                  <p className="text-xs text-white/50">ID: DR-1247</p>
                </div>
              </div>
              <button className="p-2 bg-blue-500 hover:bg-blue-600 rounded-xl transition-colors">
                <Phone className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs text-white/50 mb-1">License</p>
                <p className="text-sm text-white">DL-8472639</p>
              </div>
              <div>
                <p className="text-xs text-white/50 mb-1">Experience</p>
                <p className="text-sm text-white">8 years</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-6"
        >
          <h3 className="text-white mb-3">Recent Activity</h3>
          <div className="space-y-3">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-start gap-3">
              <div className="p-2 bg-emerald-500/20 rounded-lg">
                <MapPin className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white mb-1">Departed checkpoint</p>
                <p className="text-xs text-white/50">28 minutes ago</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 flex items-start gap-3">
              <div className="p-2 bg-blue-500/20 rounded-lg">
                <Clock className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-white mb-1">Rest break completed</p>
                <p className="text-xs text-white/50">1 hour ago</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
