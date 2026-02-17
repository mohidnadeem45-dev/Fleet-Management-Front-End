import { motion } from 'motion/react';

interface BottomTabProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: number;
  onClick?: () => void;
}

export function BottomTab({ icon, label, active = false, badge, onClick }: BottomTabProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 flex-1 py-2 transition-all"
    >
      <div className="relative">
        <motion.div
          className={`p-2 rounded-xl transition-colors ${
            active ? 'bg-blue-500' : 'bg-transparent'
          }`}
          whileTap={{ scale: 0.95 }}
        >
          <div className={active ? 'text-white' : 'text-white/60'}>
            {icon}
          </div>
        </motion.div>
        {badge && badge > 0 && (
          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full min-w-5 h-5 flex items-center justify-center px-1">
            {badge}
          </div>
        )}
      </div>
      <span className={`text-xs ${active ? 'text-blue-400' : 'text-white/40'}`}>
        {label}
      </span>
    </button>
  );
}
