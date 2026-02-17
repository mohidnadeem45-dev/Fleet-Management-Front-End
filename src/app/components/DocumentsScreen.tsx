import { ArrowLeft, Search, Filter, FileText, Image, Calendar, ChevronRight, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { useState } from 'react';

export function DocumentsScreen() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilter, setShowFilter] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');

  const documents = [
    { id: 1, name: 'Vehicle Registration TR-5634', type: 'PDF', date: '2026-02-10', category: 'vehicle' },
    { id: 2, name: 'Insurance Certificate', type: 'PDF', date: '2026-02-08', category: 'vehicle' },
    { id: 3, name: 'Customs Form SH-1923', type: 'PDF', date: '2026-02-15', category: 'shipment' },
    { id: 4, name: 'Compliance Certificate', type: 'PDF', date: '2026-02-12', category: 'compliance' },
    { id: 5, name: 'Driver License Scan', type: 'Image', date: '2026-02-05', category: 'compliance' },
  ];

  const filteredDocs = documents.filter(doc => 
    (activeCategory === 'all' || doc.category === activeCategory) &&
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-documents" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-documents)" />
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
            Documents
          </h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowFilter(true)}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <Filter className="w-6 h-6 text-white" />
          </motion.button>
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Search Bar */}
      <div className="relative z-10 px-6 pb-4">
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 flex items-center gap-3">
          <Search className="w-5 h-5 text-white/60" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="flex-1 bg-transparent text-white outline-none placeholder:text-white/40"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="relative z-10 px-6 pb-4">
        <div className="flex gap-2 overflow-x-auto">
          {[
            { id: 'all', label: 'All' },
            { id: 'vehicle', label: 'Vehicle Docs' },
            { id: 'shipment', label: 'Shipment Docs' },
            { id: 'compliance', label: 'Compliance' },
          ].map(cat => (
            <motion.button
              key={cat.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Documents List */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-24">
        <div className="space-y-3">
          {filteredDocs.map((doc, index) => (
            <motion.button
              key={doc.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * index }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/document/${doc.id}`)}
              className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  {doc.type === 'PDF' ? (
                    <FileText className="w-5 h-5 text-blue-400" />
                  ) : (
                    <Image className="w-5 h-5 text-emerald-400" />
                  )}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm text-white mb-1">{doc.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 bg-white/10 text-white/60 rounded">{doc.type}</span>
                    <span className="text-xs text-white/40">{doc.date}</span>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40" />
              </div>
            </motion.button>
          ))}
        </div>

        {/* Upload Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileTap={{ scale: 0.98 }}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors mt-6 flex items-center justify-center gap-2"
        >
          <Upload className="w-5 h-5" />
          <span>Upload Document</span>
        </motion.button>
      </div>

      {/* Filter Bottom Sheet */}
      <AnimatePresence>
        {showFilter && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowFilter(false)}
              className="absolute inset-0 bg-black/50 z-40"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="absolute bottom-0 left-0 right-0 z-50 bg-[#0a1628] border-t border-white/10 rounded-t-3xl p-6"
            >
              <h3 className="text-lg text-white mb-4">Filter Documents</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-white/60 mb-2 block">Document Type</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white">
                    <option>All Types</option>
                    <option>PDF</option>
                    <option>Image</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-white/60 mb-2 block">Date Range</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white">
                    <option>All Time</option>
                    <option>Last 7 days</option>
                    <option>Last 30 days</option>
                  </select>
                </div>
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowFilter(false)}
                  className="w-full bg-blue-500 text-white py-3 rounded-xl hover:bg-blue-600 transition-colors mt-4"
                >
                  Apply Filters
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
