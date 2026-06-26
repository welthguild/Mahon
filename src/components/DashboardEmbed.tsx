import { motion } from 'motion/react';
import { ArrowLeft, Terminal } from 'lucide-react';

interface DashboardEmbedProps {
  onBack?: () => void;
}

export default function DashboardEmbed({ onBack }: DashboardEmbedProps) {
  return (
    <div className="flex flex-col space-y-6 w-full text-white">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-neutral-800 pb-5 gap-4">
        <div className="flex items-center space-x-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 border border-neutral-800 hover:border-white transition-all text-neutral-400 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div>
            <h2 className="text-2xl font-bold tracking-tight uppercase">Developer Suite</h2>
            <p className="text-xs text-neutral-400 font-mono mt-1">INTERACTIVE MAIL DISPATCH CONSOLE</p>
          </div>
        </div>

        {/* Console Status Tag */}
        <div className="flex items-center space-x-3 self-start md:self-auto">
          <span className="inline-flex items-center space-x-1.5 bg-neutral-900 border border-neutral-800 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            <Terminal className="w-3.5 h-3.5 text-sky-400" />
            <span>Interactive Console</span>
          </span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full h-[75vh] min-h-[650px] overflow-hidden relative bg-black"
      >
        <iframe
          src="/dashboard"
          title="Developer Dashboard Suite"
          sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
          className="w-full h-full border-none bg-black"
          id="developer-dashboard-iframe"
        />
      </motion.div>
    </div>
  );
}
