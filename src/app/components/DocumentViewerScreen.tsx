import { ArrowLeft, FileText, Download, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate, useParams } from 'react-router';

export function DocumentViewerScreen() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock document data
  const documents = [
    { id: 1, name: 'Vehicle Registration TR-5634', type: 'PDF', date: '2026-02-10', category: 'vehicle' },
    { id: 2, name: 'Insurance Certificate', type: 'PDF', date: '2026-02-08', category: 'vehicle' },
    { id: 3, name: 'Customs Form SH-1923', type: 'PDF', date: '2026-02-15', category: 'shipment' },
    { id: 4, name: 'Compliance Certificate', type: 'PDF', date: '2026-02-12', category: 'compliance' },
    { id: 5, name: 'Driver License Scan', type: 'Image', date: '2026-02-05', category: 'compliance' },
  ];

  const document = documents.find(doc => doc.id === Number(id)) || documents[0];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-doc-viewer" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-doc-viewer)" />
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
          <h1 className="text-lg text-white absolute left-1/2 transform -translate-x-1/2 max-w-[60%] truncate">
            {document.name}
          </h1>
          <motion.button
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors"
          >
            <Share2 className="w-6 h-6 text-white" />
          </motion.button>
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Document Info */}
      <div className="relative z-10 px-6 pb-4">
        <div className="flex items-center gap-3">
          <span className="text-xs px-2 py-1 bg-white/10 text-white/60 rounded">{document.type}</span>
          <span className="text-xs text-white/40">{document.date}</span>
        </div>
      </div>

      {/* Document Preview */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 mb-4"
        >
          <div className="flex flex-col items-center justify-center h-96 bg-white/5 rounded-lg">
            <FileText className="w-16 h-16 text-white/20 mb-4" />
            <p className="text-white/60 text-sm mb-2">Document Preview</p>
            <p className="text-white/40 text-xs">{document.name}</p>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <motion.button
            whileTap={{ scale: 0.98 }}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            <span>Download Document</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl transition-colors border border-white/10 flex items-center justify-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            <span>Share Document</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
