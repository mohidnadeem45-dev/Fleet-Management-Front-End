import { Shield, MapPin, Map, Truck, Package, Bell as BellIcon, Menu, User, Settings, FileText, BarChart3, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { BottomTab } from './BottomTab';
import { useState } from 'react';

export function MoreScreen() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const menuItems = [
    { icon: User, label: 'Profile', description: 'View and edit profile', color: 'blue', path: '/profile' },
    { icon: BarChart3, label: 'Reports', description: 'Analytics & insights', color: 'purple', path: '/reports' },
    { icon: FileText, label: 'Documents', description: 'Compliance files', color: 'emerald', path: '/documents' },
    { icon: Settings, label: 'Settings', description: 'App preferences', color: 'gray', path: '/settings' },
    { icon: HelpCircle, label: 'Help & Support', description: 'FAQs and contact', color: 'blue', path: '/help' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-more" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-more)" />
        </svg>
      </div>

      {/* Top Header - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6 bg-gradient-to-b from-[#0a1628] to-transparent flex-shrink-0"
      >
        <div className="flex items-center justify-between mb-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/dashboard')}
            className="relative w-10 h-10 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] rounded-full flex items-center justify-center border border-white/10 shadow-lg"
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/10 to-transparent" />
            <div className="relative flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-400 absolute" strokeWidth={1.5} />
              <MapPin className="w-3 h-3 text-blue-300 relative z-10 translate-y-0.5" strokeWidth={2} fill="currentColor" />
            </div>
          </motion.button>
          <h1 className="text-lg text-white absolute left-1/2 transform -translate-x-1/2">
            More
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
      </motion.div>

      {/* Profile Card & Menu Items - Scrollable */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-24">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/profile')}
          className="w-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-6 hover:from-blue-500/25 hover:to-purple-500/25 transition-all"
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl">
              JD
            </div>
            <div className="flex-1 text-left">
              <p className="text-lg text-white mb-1">John Doe</p>
              <p className="text-sm text-white/60 mb-2">Fleet Manager</p>
              <div className="flex items-center gap-2">
                <span className="text-xs px-2 py-1 bg-blue-500/30 text-blue-300 rounded-lg">
                  ACME-LOGISTICS
                </span>
              </div>
            </div>
          </div>
        </motion.button>

        {/* Menu Items */}
        <div className="space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(item.path)}
                className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-${item.color}-500/20 rounded-xl`}>
                    <Icon className={`w-5 h-5 text-${item.color}-400`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm text-white mb-1">{item.label}</p>
                    <p className="text-xs text-white/50">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/40" />
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Logout Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowLogoutModal(true)}
          className="w-full bg-red-500/10 border border-red-500/20 rounded-xl p-4 hover:bg-red-500/20 transition-all mt-6"
        >
          <div className="flex items-center justify-center gap-3">
            <LogOut className="w-5 h-5 text-red-400" />
            <span className="text-sm text-red-400">Log Out</span>
          </div>
        </motion.button>

        {/* App Version */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/about')}
          className="text-center mt-8 mb-4 w-full"
        >
          <p className="text-xs text-white/30">TrackSure v1.0.0</p>
          <p className="text-xs text-white/20 mt-1">© 2026 All rights reserved</p>
        </motion.button>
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
            badge={3}
            onClick={() => navigate('/alerts')}
          />
          <BottomTab
            icon={<Menu className="w-5 h-5" />}
            label="More"
            active={true}
          />
        </div>
      </motion.div>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutModal(false)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 bg-[#0a1628] border border-white/10 rounded-2xl p-6 w-[calc(100%-48px)] max-w-sm"
            >
              <h3 className="text-lg text-white mb-2">Log out?</h3>
              <p className="text-sm text-white/60 mb-6">You will be returned to the login screen.</p>
              <div className="flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 bg-white/10 text-white py-3 rounded-xl hover:bg-white/20 transition-colors border border-white/10"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setShowLogoutModal(false);
                    navigate('/login');
                  }}
                  className="flex-1 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition-colors"
                >
                  Log Out
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}