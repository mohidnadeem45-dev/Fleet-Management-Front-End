import { ArrowLeft, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function ChangePasswordScreen() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleUpdate = () => {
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
            <pattern id="grid-change-password" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-change-password)" />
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
            Change Password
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
          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">Current Password</label>
            <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
              <Lock className="w-5 h-5 text-blue-400" />
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="flex-1 bg-transparent text-white outline-none placeholder:text-white/30"
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="text-xs text-white/50 mb-2 block">New Password</label>
            <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
              <Lock className="w-5 h-5 text-blue-400" />
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="flex-1 bg-transparent text-white outline-none placeholder:text-white/30"
              />
            </div>
          </div>

          <div>
            <label className="text-xs text-white/50 mb-2 block">Confirm New Password</label>
            <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
              <Lock className="w-5 h-5 text-blue-400" />
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm new password"
                className="flex-1 bg-transparent text-white outline-none placeholder:text-white/30"
              />
            </div>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleUpdate}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors"
        >
          Update Password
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
            Password updated successfully!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
