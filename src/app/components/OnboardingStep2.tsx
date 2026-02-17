import { Shield, MapPin, Package, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ProgressDots } from './ProgressDots';

export function OnboardingStep2() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-onboarding-2" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-onboarding-2)" />
        </svg>
      </div>

      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-6 flex flex-col items-center gap-6"
      >
        {/* Small Logo Icon */}
        <div className="relative w-14 h-14 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] rounded-xl shadow-xl shadow-black/30 flex items-center justify-center border border-white/10">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-400/10 to-transparent" />
          <div className="relative flex items-center justify-center">
            <Shield className="w-6 h-6 text-blue-400 absolute" strokeWidth={1.5} />
            <MapPin className="w-4 h-4 text-blue-300 relative z-10 translate-y-0.5" strokeWidth={2} fill="currentColor" />
          </div>
        </div>

        {/* Progress Dots */}
        <ProgressDots total={3} current={1} />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 pb-8">
        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mb-12 w-64 h-64 flex items-center justify-center"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-3xl" />
          
          {/* Package Icon with Shield */}
          <motion.div
            className="relative"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="relative bg-emerald-500 p-8 rounded-3xl shadow-lg shadow-emerald-500/50">
              <Package className="w-20 h-20 text-white" strokeWidth={1.5} />
              
              {/* Shield Badge */}
              <motion.div
                className="absolute -top-2 -right-2 bg-blue-500 p-2 rounded-full shadow-lg"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <Shield className="w-6 h-6 text-white" strokeWidth={2} />
              </motion.div>

              {/* Notification Badge */}
              <motion.div
                className="absolute -bottom-2 -left-2 bg-orange-500 p-2 rounded-full shadow-lg"
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.7 }}
              >
                <Bell className="w-5 h-5 text-white" strokeWidth={2} />
              </motion.div>
            </div>
          </motion.div>

          {/* Floating Checkmarks */}
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="absolute w-8 h-8 bg-emerald-400/20 rounded-full border-2 border-emerald-400 flex items-center justify-center"
              style={{
                top: `${30 + index * 15}%`,
                right: `${10 + index * 10}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.8 + index * 0.1 }}
            >
              <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </motion.div>
          ))}
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-3xl font-bold text-white text-center mb-4"
        >
          Customs Compliance
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-base text-blue-200/70 text-center max-w-sm leading-relaxed"
        >
          Monitor cargo shipments and receive instant alerts for customs clearance events.
        </motion.p>
      </div>

      {/* Bottom Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative z-10 px-8 pb-12 flex flex-col items-center gap-4"
      >
        <button
          onClick={() => navigate('/onboarding/3')}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/30 transition-all duration-200 active:scale-[0.98]"
        >
          Next
        </button>
        <button
          onClick={() => navigate('/login')}
          className="text-blue-200/60 hover:text-blue-200 transition-colors duration-200 text-sm"
        >
          Skip
        </button>
      </motion.div>
    </div>
  );
}
