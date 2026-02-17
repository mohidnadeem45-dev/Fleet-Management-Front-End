import { ArrowLeft, Bell, MapPin, Globe, Moon, Lock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function SettingsScreen() {
  const navigate = useNavigate();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [units, setUnits] = useState('km');

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-settings" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-settings)" />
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
            Settings
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 overflow-y-auto h-full px-6 pb-32">
        {/* Notifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4">Notifications</h3>
          
          <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3 mb-3">
            <Bell className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">Enable Notifications</span>
            <button
              onClick={() => setNotificationsEnabled(!notificationsEnabled)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                notificationsEnabled ? 'bg-blue-500' : 'bg-white/20'
              }`}
            >
              <motion.div
                animate={{ x: notificationsEnabled ? 24 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 w-4 h-4 bg-white rounded-full"
              />
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/alert-preferences')}
            className="w-full bg-white/5 rounded-lg p-3 flex items-center gap-3 hover:bg-white/10 transition-all"
          >
            <Bell className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">Alert Types</span>
            <ChevronRight className="w-5 h-5 text-white/40" />
          </motion.button>
        </motion.div>

        {/* Display Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4">Display & Units</h3>
          
          <div className="bg-white/5 rounded-lg p-3 mb-3">
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              <span className="flex-1 text-left text-white text-sm">Units</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setUnits('km')}
                className={`flex-1 py-2 rounded-lg text-sm transition-all ${
                  units === 'km' ? 'bg-blue-500 text-white' : 'bg-white/5 text-white/60'
                }`}
              >
                Km/h
              </button>
              <button
                onClick={() => setUnits('mph')}
                className={`flex-1 py-2 rounded-lg text-sm transition-all ${
                  units === 'mph' ? 'bg-blue-500 text-white' : 'bg-white/5 text-white/60'
                }`}
              >
                Mph
              </button>
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3 opacity-60">
            <Moon className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">Dark Theme</span>
            <div className="relative w-12 h-6 rounded-full bg-blue-500">
              <div className="absolute top-1 right-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
        </motion.div>

        {/* Other Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4">Other</h3>
          
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white/5 rounded-lg p-3 flex items-center gap-3 mb-3 hover:bg-white/10 transition-all opacity-60"
          >
            <Globe className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">Language</span>
            <span className="text-white/60 text-sm">English</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/terms')}
            className="w-full bg-white/5 rounded-lg p-3 flex items-center gap-3 hover:bg-white/10 transition-all"
          >
            <Lock className="w-5 h-5 text-blue-400" />
            <span className="flex-1 text-left text-white text-sm">Privacy & Terms</span>
            <ChevronRight className="w-5 h-5 text-white/40" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
