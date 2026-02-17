import { ArrowLeft, Search, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function ShipmentSearchScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const recentSearches = ['SH-1923', 'SH-2847', 'SH-3102'];
  const searchResults = [
    { id: 1, code: 'SH-1923', status: 'In Transit', route: 'Los Angeles → New York' },
    { id: 2, code: 'SH-1945', status: 'Delivered', route: 'Seattle → Miami' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-search-shipment" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-search-shipment)" />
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
              placeholder="Search shipment code…"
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
            {searchResults.map((shipment) => (
              <motion.button
                key={shipment.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/shipment/${shipment.id}`)}
                className="w-full bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="text-left">
                    <p className="text-white mb-1">{shipment.code}</p>
                    <p className="text-xs text-white/50 mb-1">{shipment.status}</p>
                    <p className="text-xs text-white/40">{shipment.route}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
