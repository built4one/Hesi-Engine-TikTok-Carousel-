import React, { useEffect, useRef } from 'react';

interface TerminalLogProps {
  logs: string[];
}

const TerminalLog: React.FC<TerminalLogProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  // We want the newest logs at the top for this dashboard style
  return (
    <div className="w-full h-48 bg-black border border-hesi-border rounded-sm p-4 font-mono text-xs overflow-y-auto shadow-inner relative">
      <div className="sticky top-0 left-0 right-0 flex justify-between items-center mb-2 pb-2 border-b border-hesi-border bg-black z-10">
         <span className="text-[10px] font-black tracking-widest text-hesi-muted uppercase">SYSTEM ACTIVITY</span>
         <span className="w-2 h-2 bg-hesi-primary rounded-full animate-pulse"></span>
      </div>
      <div className="space-y-2">
        {logs.map((log, i) => (
          <div key={i} className="flex gap-3 border-l border-hesi-border pl-2 hover:border-hesi-primary transition-colors">
            <span className="text-hesi-muted/50 shrink-0 select-none">&gt;&gt;</span>
            <span className="text-white/80">{log}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TerminalLog;