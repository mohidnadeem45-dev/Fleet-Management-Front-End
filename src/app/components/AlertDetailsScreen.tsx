import { ArrowLeft, AlertTriangle, AlertCircle, Info, CheckCircle, MapPin, Package, Truck, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate, useParams, useLocation } from 'react-router';

// Alert database - should match the alerts in AlertsScreen
const alertsDatabase = [
  { 
    id: 1, 
    type: 'warning', 
    title: 'Shipment SH-1923 delayed', 
    message: 'Expected arrival postponed by 2 hours', 
    time: '12 min ago', 
    color: 'orange',
    relatedType: 'shipment',
    relatedId: '1'
  },
  { 
    id: 2, 
    type: 'critical', 
    title: 'Vehicle TR-5634 offline', 
    message: 'No GPS signal for 15 minutes', 
    time: '15 min ago', 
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
    color: 'orange',
    relatedType: 'vehicle',
    relatedId: '2'
  },
];

export function AlertDetailsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  
  // Try to get alert data from navigation state first, otherwise look it up by ID
  let alertData = location.state?.alertData;
  
  // If no state data, find the alert by ID from the database
  if (!alertData && id) {
    const foundAlert = alertsDatabase.find(a => a.id === parseInt(id));
    if (foundAlert) {
      alertData = foundAlert;
    }
  }

  // Final fallback
  if (!alertData) {
    alertData = alertsDatabase[0];
  }

  const currentAlert = alertData;

  // Get icon based on type
  const getIcon = (type: string, color: string) => {
    switch (type) {
      case 'critical':
        return AlertCircle;
      case 'warning':
        return AlertTriangle;
      case 'info':
        return color === 'emerald' ? CheckCircle : Info;
      default:
        return Info;
    }
  };

  const Icon = getIcon(currentAlert.type, currentAlert.color);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-alert-details" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-alert-details)" />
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
            Alert Details
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content - Scrollable */}
      <div className="relative z-10 overflow-y-auto h-full px-6 pb-32">
        {/* Alert Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className={`p-3 bg-${currentAlert.color}-500/20 rounded-xl`}>
              <Icon className={`w-6 h-6 text-${currentAlert.color}-400`} />
            </div>
            <div className="flex-1">
              <h2 className="text-lg text-white mb-2">{currentAlert.title}</h2>
              <span className={`text-xs px-2 py-1 bg-${currentAlert.color}-500/20 text-${currentAlert.color}-400 rounded-lg`}>
                {currentAlert.type.charAt(0).toUpperCase() + currentAlert.type.slice(1)}
              </span>
            </div>
          </div>

          {/* Full Description */}
          <div className="bg-white/5 rounded-lg p-4 mb-4">
            <p className="text-sm text-white/80 mb-3">{currentAlert.message}</p>
            <p className="text-xs text-white/40">Occurred {currentAlert.time}</p>
          </div>

          {/* Timestamp Details */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-xs text-white/50 mb-1">Detected</p>
              <p className="text-sm text-white">{currentAlert.time}</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-xs text-white/50 mb-1">Status</p>
              <p className="text-sm text-white">Active</p>
            </div>
          </div>
        </motion.div>

        {/* Location Mini Card (Placeholder) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-5 h-5 text-blue-400" />
            <h3 className="text-white">Location</h3>
          </div>
          <div className="bg-[#0d1f2d] rounded-lg p-4 relative overflow-hidden">
            {/* Mock Map */}
            <svg className="absolute inset-0 w-full h-full opacity-10">
              <defs>
                <pattern id="map-mini" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#3b5a7d" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#map-mini)" />
            </svg>
            <div className="relative">
              <p className="text-sm text-white mb-1">Last Known Position</p>
              <p className="text-xs text-white/60">Pennsylvania, USA</p>
            </div>
          </div>
        </motion.div>

        {/* Related Item */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <h3 className="text-white mb-3">Related Item</h3>
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 bg-blue-500/20 rounded-xl`}>
              {currentAlert.relatedType === 'vehicle' ? (
                <Truck className="w-5 h-5 text-blue-400" />
              ) : (
                <Package className="w-5 h-5 text-blue-400" />
              )}
            </div>
            <div className="flex-1">
              <p className="text-xs text-white/60 mb-1">
                {currentAlert.relatedType === 'vehicle' ? 'Vehicle' : 'Shipment'}
              </p>
              <p className="text-white">
                {currentAlert.relatedType === 'vehicle' 
                  ? `TR-${currentAlert.relatedId}` 
                  : `SH-${currentAlert.relatedId}`}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          {currentAlert.relatedType === 'vehicle' ? (
            <div className="space-y-2">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/vehicle/${currentAlert.relatedId}`)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <span>Open Vehicle</span>
                <ExternalLink className="w-4 h-4" />
              </motion.button>
              {currentAlert.title.includes('Speed') && (
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/playback/${currentAlert.relatedId}`)}
                  className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl transition-colors border border-white/10"
                >
                  View Playback
                </motion.button>
              )}
            </div>
          ) : (
            <motion.button
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/shipment/${currentAlert.relatedId}`)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              <span>Open Shipment</span>
              <ExternalLink className="w-4 h-4" />
            </motion.button>
          )}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5"
        >
          <h3 className="text-white mb-3">Recommendations</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5" />
              <span>Monitor the situation closely</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5" />
              <span>Contact dispatch if issue persists</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-white/70">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5" />
              <span>Check related vehicle or shipment status</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}