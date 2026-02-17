import { Shield, MapPin, Truck, Navigation } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { ProgressDots } from './ProgressDots';

export function OnboardingStep1() {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern - Subtle */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-onboarding" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-onboarding)" />
        </svg>
      </div>

      {/* Top Section - Logo & Progress */}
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
        <ProgressDots total={3} current={0} />
      </motion.div>

      {/* Main Content - Centered */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 pb-8">
        {/* Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mb-12 w-64 h-64 flex items-center justify-center"
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-3xl" />
          
          {/* Map Base */}
          <svg
            viewBox="0 0 200 200"
            className="absolute w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Map Grid Background */}
            <rect x="30" y="50" width="140" height="100" rx="8" fill="#1e3a5f" opacity="0.3" />
            <path d="M 40 70 L 160 70 M 40 90 L 160 90 M 40 110 L 160 110 M 40 130 L 160 130" stroke="#3b5a7d" strokeWidth="1" opacity="0.5" />
            <path d="M 60 60 L 60 140 M 80 60 L 80 140 M 100 60 L 100 140 M 120 60 L 120 140 M 140 60 L 140 140" stroke="#3b5a7d" strokeWidth="1" opacity="0.5" />
            
            {/* Route Line */}
            <motion.path
              d="M 50 130 Q 100 80, 150 110"
              stroke="#60a5fa"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="5,5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          {/* Truck Icon */}
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            animate={{
              x: [-20, 20, -20],
              y: [-10, 10, -10],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <div className="relative bg-blue-500 p-4 rounded-2xl shadow-lg shadow-blue-500/50">
              <Truck className="w-10 h-10 text-white" strokeWidth={2} />
            </div>
          </motion.div>

          {/* Location Pin */}
          <motion.div
            className="absolute bottom-8 right-8"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Navigation className="w-8 h-8 text-blue-400 drop-shadow-lg" strokeWidth={2} fill="currentColor" />
          </motion.div>
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-3xl font-bold text-white text-center mb-4"
        >
          Track Vehicles Live
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-base text-blue-200/70 text-center max-w-sm leading-relaxed"
        >
          View real-time locations, speed, and status from hardware GPS trackers.
        </motion.p>
      </div>

      {/* Bottom Section - Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative z-10 px-8 pb-12 flex flex-col items-center gap-4"
      >
        {/* Primary Button */}
        <button
          onClick={() => navigate('/onboarding/2')}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 px-6 rounded-2xl shadow-lg shadow-blue-500/30 transition-all duration-200 active:scale-[0.98]"
        >
          Next
        </button>

        {/* Secondary Button */}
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
