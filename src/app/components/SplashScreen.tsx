import { Shield, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';

export function SplashScreen() {
  const navigate = useNavigate();

  // Auto-transition to onboarding after 1200ms
  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding/1');
    }, 1200);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col items-center justify-between">
      {/* Background Pattern - Map Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Background - Faint Route Lines */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0">
          <path 
            d="M 50 400 Q 150 200, 250 400 T 450 400" 
            stroke="white" 
            strokeWidth="2" 
            fill="none"
            strokeLinecap="round"
          />
          <path 
            d="M 100 600 Q 200 450, 300 550 T 500 500" 
            stroke="white" 
            strokeWidth="2" 
            fill="none"
            strokeLinecap="round"
          />
          <path 
            d="M 0 300 Q 100 150, 200 250 T 400 300" 
            stroke="white" 
            strokeWidth="2" 
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628]/50 via-transparent to-transparent pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center flex-1 px-8">
        {/* Logo Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-8"
        >
          {/* Logo Icon - Rounded Square */}
          <div className="relative w-24 h-24 bg-gradient-to-br from-[#1e3a5f] to-[#2a4a6f] rounded-2xl shadow-2xl shadow-black/40 flex items-center justify-center border border-white/10">
            {/* Inner Glow Effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-400/10 to-transparent" />
            
            {/* Icon Combination: Pin + Shield */}
            <div className="relative flex items-center justify-center">
              <Shield className="w-10 h-10 text-blue-400 absolute" strokeWidth={1.5} />
              <MapPin className="w-7 h-7 text-blue-300 relative z-10 translate-y-0.5" strokeWidth={2} fill="currentColor" />
            </div>
          </div>
        </motion.div>

        {/* App Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl font-bold text-white tracking-tight mb-3"
        >
          TrackSure
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-base text-blue-200/70 tracking-wide text-center max-w-xs"
        >
          Real-time Fleet & Cargo Compliance
        </motion.p>
      </div>

      {/* Bottom Section */}
      <div className="relative z-10 pb-12 flex flex-col items-center gap-6">
        {/* Loading Indicator - Animated Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center gap-2"
        >
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="w-2 h-2 bg-blue-400 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: index * 0.2,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>

        {/* Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-xs text-white/25 tracking-wider"
        >
          Powered by [Company Name]
        </motion.p>
      </div>
    </div>
  );
}