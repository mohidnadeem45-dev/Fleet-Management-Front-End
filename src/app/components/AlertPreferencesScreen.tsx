import { ArrowLeft, AlertCircle, AlertTriangle, Info, MapPin, Activity, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function AlertPreferencesScreen() {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState({
    overspeed: true,
    offline: true,
    geofence: false,
    routeDeviation: true,
    tamper: true,
    maintenance: false,
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSave = () => {
    setShowSuccessModal(true);
    setTimeout(() => {
      setShowSuccessModal(false);
      navigate(-1);
    }, 2000);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-alert-pref" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-alert-pref)" />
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
            Alert Preferences
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 overflow-y-auto h-full px-6 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-4">Select Alert Types</h3>
          
          {[
            { key: 'overspeed', label: 'Overspeed Alerts', icon: Activity, color: 'red' },
            { key: 'offline', label: 'Vehicle Offline', icon: AlertCircle, color: 'orange' },
            { key: 'geofence', label: 'Geofence Violations', icon: MapPin, color: 'purple' },
            { key: 'routeDeviation', label: 'Route Deviation', icon: AlertTriangle, color: 'orange' },
            { key: 'tamper', label: 'Tamper Alerts', icon: AlertCircle, color: 'red' },
            { key: 'maintenance', label: 'Maintenance Due', icon: Wrench, color: 'blue' },
          ].map(({ key, label, icon: Icon, color }) => (
            <div key={key} className="bg-white/5 rounded-lg p-3 flex items-center gap-3 mb-3">
              <Icon className={`w-5 h-5 text-${color}-400`} />
              <span className="flex-1 text-left text-white text-sm">{label}</span>
              <button
                onClick={() => setPreferences(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }))}
                className={`relative w-12 h-6 rounded-full transition-colors ${
                  preferences[key as keyof typeof preferences] ? 'bg-blue-500' : 'bg-white/20'
                }`}
              >
                <motion.div
                  animate={{ x: preferences[key as keyof typeof preferences] ? 24 : 2 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  className="absolute top-1 w-4 h-4 bg-white rounded-full"
                />
              </button>
            </div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSave}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors"
        >
          Save Preferences
        </motion.button>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute top-24 left-1/2 transform -translate-x-1/2 z-50 bg-emerald-500 text-white px-6 py-3 rounded-xl shadow-lg"
          >
            Preferences saved successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
