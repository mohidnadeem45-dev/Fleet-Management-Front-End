import { ArrowLeft, Shield, MapPin, Code, Package as PackageIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export function AboutScreen() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-about" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-about)" />
        </svg>
      </div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6"
      >
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </motion.button>
          <h1 className="text-xl text-white absolute left-1/2 transform -translate-x-1/2">
            About
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 overflow-y-auto h-full px-6 pb-32">
        {/* App Logo & Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="relative w-20 h-20 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] rounded-2xl flex items-center justify-center border border-white/10 shadow-lg mb-4">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400/10 to-transparent" />
            <div className="relative flex items-center justify-center">
              <Shield className="w-10 h-10 text-blue-400 absolute" strokeWidth={1.5} />
              <MapPin className="w-6 h-6 text-blue-300 relative z-10 translate-y-1" strokeWidth={2} fill="currentColor" />
            </div>
          </div>
          <h2 className="text-2xl text-white mb-2">TrackSure</h2>
          <p className="text-sm text-white/60">Fleet Tracking & Customs Cargo Monitoring</p>
        </motion.div>

        {/* Version Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-3">Version Information</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/60">Version</span>
              <span className="text-sm text-white">1.0.0</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/60">Build</span>
              <span className="text-sm text-white">2026.02.17</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/60">Platform</span>
              <span className="text-sm text-white">Web Application</span>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-3">Features</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm text-white mb-1">Real-time GPS Tracking</p>
                <p className="text-xs text-white/60">Track your fleet in real-time with precise location data</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <PackageIcon className="w-5 h-5 text-emerald-400 mt-0.5" />
              <div>
                <p className="text-sm text-white mb-1">Shipment Monitoring</p>
                <p className="text-xs text-white/60">Complete visibility of cargo and customs clearance</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-purple-400 mt-0.5" />
              <div>
                <p className="text-sm text-white mb-1">Compliance Grade Security</p>
                <p className="text-xs text-white/60">Enterprise-level data protection and encryption</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Credits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5"
        >
          <h3 className="text-white mb-3">Credits</h3>
          <p className="text-xs text-white/60 mb-3">
            © 2026 TrackSure. All rights reserved.
          </p>
          <p className="text-xs text-white/60">
            Developed with precision for logistics and supply chain professionals.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
