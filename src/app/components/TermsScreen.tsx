import { ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export function TermsScreen() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-terms" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-terms)" />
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
            Privacy & Terms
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
          className="space-y-6"
        >
          <section>
            <h2 className="text-white text-lg mb-3">Privacy Policy</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5">
              <p className="text-sm text-white/70 mb-3">
                TrackSure respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, and safeguard your information.
              </p>
              <p className="text-sm text-white/70 mb-3">
                <strong className="text-white">Data Collection:</strong> We collect information necessary to provide fleet tracking and customs cargo monitoring services, including location data, vehicle information, and user credentials.
              </p>
              <p className="text-sm text-white/70">
                <strong className="text-white">Data Usage:</strong> Your data is used solely for service delivery, analytics, and improving user experience. We do not sell your data to third parties.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-white text-lg mb-3">Terms of Service</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5">
              <p className="text-sm text-white/70 mb-3">
                By using TrackSure, you agree to comply with these terms and conditions.
              </p>
              <p className="text-sm text-white/70 mb-3">
                <strong className="text-white">Service Usage:</strong> The service is provided for legitimate business purposes related to fleet management and cargo tracking.
              </p>
              <p className="text-sm text-white/70 mb-3">
                <strong className="text-white">Account Security:</strong> You are responsible for maintaining the confidentiality of your account credentials.
              </p>
              <p className="text-sm text-white/70">
                <strong className="text-white">Limitation of Liability:</strong> TrackSure is provided "as is" without warranties. We are not liable for indirect or consequential damages.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-white text-lg mb-3">Contact Information</h2>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5">
              <p className="text-sm text-white/70">
                For questions about our privacy policy or terms of service, please contact us at:
              </p>
              <p className="text-sm text-blue-400 mt-2">legal@tracksure.com</p>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
