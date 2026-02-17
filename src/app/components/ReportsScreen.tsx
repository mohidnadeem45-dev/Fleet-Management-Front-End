import { ArrowLeft, BarChart3, FileText, TrendingUp, Package, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export function ReportsScreen() {
  const navigate = useNavigate();

  const reports = [
    { id: 1, icon: BarChart3, title: 'Daily Mileage Report', description: 'Total distance covered today', color: 'blue' },
    { id: 2, icon: TrendingUp, title: 'Weekly Trips Summary', description: 'Completed trips this week', color: 'emerald' },
    { id: 3, icon: BarChart3, title: 'Vehicle Utilization', description: 'Fleet efficiency metrics', color: 'purple' },
    { id: 4, icon: Package, title: 'Shipment Compliance Summary', description: 'Customs and regulations', color: 'orange' },
    { id: 5, icon: AlertTriangle, title: 'Alerts Summary', description: 'Incidents and warnings', color: 'red' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#0a1628] via-[#0f1f35] to-[#1a2332] flex flex-col">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid-reports" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-reports)" />
        </svg>
      </div>

      {/* Top Header - Fixed */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 pt-12 pb-4 px-6 flex-shrink-0"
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
            Reports
          </h1>
          <div className="w-10" />
        </div>
        <div className="h-px bg-white/10" />
      </motion.div>

      {/* Content - Scrollable */}
      <div className="relative z-10 flex-1 overflow-y-auto px-6 pb-8">
        <div className="space-y-3">
          {reports.map((report, index) => {
            const Icon = report.icon;
            return (
              <motion.button
                key={report.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/report/${report.id}`)}
                className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 bg-${report.color}-500/20 rounded-xl`}>
                    <Icon className={`w-6 h-6 text-${report.color}-400`} />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm text-white mb-1">{report.title}</p>
                    <p className="text-xs text-white/60">{report.description}</p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}