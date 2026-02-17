import { ArrowLeft, Package, MapPin, Truck, User, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router';
import { useState } from 'react';

export function ShipmentDetailsScreen() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('timeline');

  // Mock shipment data
  const shipment = {
    code: 'SH-1923',
    status: 'In Transit',
    origin: 'Los Angeles, CA',
    destination: 'New York, NY',
    progress: 65,
    vehicle: 'TR-2847',
    driver: 'John Smith',
    eta: '2 hours',
    color: 'blue',
  };

  const timeline = [
    { time: '10:30 AM', date: 'Today', event: 'In Transit to New York', location: 'Pennsylvania', status: 'current' },
    { time: '08:15 AM', date: 'Today', event: 'Departed from checkpoint', location: 'Ohio', status: 'completed' },
    { time: '11:45 PM', date: 'Yesterday', event: 'Customs cleared', location: 'Illinois', status: 'completed' },
    { time: '06:20 PM', date: 'Yesterday', event: 'Departed from origin', location: 'Los Angeles', status: 'completed' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-shipment-details" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-shipment-details)" />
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
            Shipment Details
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content - Scrollable */}
      <div className="relative z-10 overflow-y-auto h-full px-6 pb-32">
        {/* Shipment Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 mb-4"
        >
          <div className="flex items-start gap-4 mb-4">
            <div className={`p-3 bg-${shipment.color}-500/20 rounded-xl`}>
              <Package className={`w-6 h-6 text-${shipment.color}-400`} />
            </div>
            <div className="flex-1">
              <h2 className="text-xl text-white mb-1">{shipment.code}</h2>
              <span className={`text-xs px-2 py-1 bg-${shipment.color}-500/20 text-${shipment.color}-400 rounded-lg`}>
                {shipment.status}
              </span>
            </div>
          </div>

          {/* Route */}
          <div className="bg-white/5 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-400 mt-1" />
              <div className="flex-1">
                <p className="text-sm text-white/60 mb-1">Origin</p>
                <p className="text-white mb-3">{shipment.origin}</p>
                <div className="h-px bg-white/10 my-3" />
                <p className="text-sm text-white/60 mb-1">Destination</p>
                <p className="text-white">{shipment.destination}</p>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/60">Progress</span>
              <span className="text-white">{shipment.progress}%</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className={`h-full bg-${shipment.color}-500 rounded-full transition-all duration-500`}
                style={{ width: `${shipment.progress}%` }}
              />
            </div>
          </div>

          {/* ETA */}
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-white/40" />
            <span className="text-white/60">ETA:</span>
            <span className="text-white">{shipment.eta}</span>
          </div>
        </motion.div>

        {/* Vehicle & Driver Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 gap-3 mb-4"
        >
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Truck className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-white/60">Vehicle</span>
            </div>
            <p className="text-white">{shipment.vehicle}</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-white/60">Driver</span>
            </div>
            <p className="text-white">{shipment.driver}</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-4"
        >
          <div className="flex gap-2 mb-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('timeline')}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                activeTab === 'timeline'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-white/60 border border-white/10'
              }`}
            >
              Timeline
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('seal')}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                activeTab === 'seal'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-white/60 border border-white/10'
              }`}
            >
              Seal
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab('alerts')}
              className={`flex-1 py-2.5 rounded-xl transition-all ${
                activeTab === 'alerts'
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-white/60 border border-white/10'
              }`}
            >
              Alerts
            </motion.button>
          </div>

          {/* Timeline Tab Content */}
          {activeTab === 'timeline' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              {timeline.map((event, index) => (
                <div
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4"
                >
                  <div className="flex items-start gap-3">
                    {event.status === 'current' ? (
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Clock className="w-4 h-4 text-blue-400" />
                      </div>
                    ) : (
                      <div className="p-2 bg-emerald-500/20 rounded-lg">
                        <CheckCircle className="w-4 h-4 text-emerald-400" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="text-white mb-1">{event.event}</p>
                      <p className="text-xs text-white/60 mb-1">{event.location}</p>
                      <p className="text-xs text-white/40">
                        {event.time} • {event.date}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Seal Tab Content */}
          {activeTab === 'seal' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5"
            >
              <div className="text-center">
                <div className="inline-flex p-4 bg-emerald-500/20 rounded-xl mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
                <p className="text-white mb-2">Seal Intact</p>
                <p className="text-sm text-white/60 mb-4">Seal ID: SL-92847</p>
                <p className="text-xs text-white/40">Last verified: 30 minutes ago</p>
              </div>
            </motion.div>
          )}

          {/* Alerts Tab Content */}
          {activeTab === 'alerts' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-yellow-500/20 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-yellow-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white mb-1">Slight delay expected</p>
                    <p className="text-xs text-white/60 mb-1">Weather conditions</p>
                    <p className="text-xs text-white/40">2 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="text-center py-8 text-white/40 text-sm">
                No critical alerts
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
