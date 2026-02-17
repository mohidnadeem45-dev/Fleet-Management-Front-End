import { ArrowLeft, Search, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function VehicleSearchScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const recentSearches = ['TR-2847', 'ABC 1234', 'TR-1045'];
  const searchResults = [
    { id: 1, name: 'TR-2847', plate: 'ABC 1234', status: 'Moving' },
    { id: 2, name: 'TR-2856', plate: 'ABC 5678', status: 'Stopped' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-search" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-search)" />
        </svg>
      </div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6"
      >
        <div className="flex items-center gap-3 mb-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate(-1)}
            className="p-2 -ml-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </motion.button>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
            <input
              type="text"
              placeholder="Search vehicle / plate…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/40 py-3 pl-11 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 px-6 overflow-y-auto h-full pb-32">
        {/* Recent Searches */}
        {!searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <h3 className="text-white/60 text-sm mb-3">Recent Searches</h3>
            <div className="space-y-2">
              {recentSearches.map((search, index) => (
                <motion.button
                  key={index}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSearchQuery(search)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-3 hover:bg-white/10 transition-all flex items-center gap-3"
                >
                  <Clock className="w-4 h-4 text-white/40" />
                  <span className="text-white text-sm">{search}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Search Results */}
        {searchQuery && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <h3 className="text-white/60 text-sm mb-3">Results</h3>
            {searchResults.map((vehicle) => (
              <motion.button
                key={vehicle.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/vehicle/${vehicle.id}`)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-white mb-1">{vehicle.name}</p>
                    <p className="text-xs text-white/50">{vehicle.plate}</p>
                  </div>
                  <span className="text-xs text-white/60">{vehicle.status}</span>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
