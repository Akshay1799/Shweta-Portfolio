import React from 'react';

interface ProjectCardImageProps {
  slug: string;
  className?: string;
}

export const ProjectCardImage: React.FC<ProjectCardImageProps> = ({ slug, className }) => {
  const baseClass = `w-full h-48 sm:h-56 relative overflow-hidden bg-slate-900 border-b border-border-custom flex items-center justify-center ${className || ''}`;

  // Custom styling matrices representing each application interface
  switch (slug) {
    case 'ai-recruitment-platform':
      return (
        <div className={baseClass}>
          {/* Subtle grid background */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px]" />
          
          <div className="w-5/6 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-3 text-[10px] text-white/90 space-y-2 card-shadow">
            <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
              <span className="font-semibold tracking-wide">Candidate Screening Pool</span>
              <span className="bg-primary-accent text-white px-2 py-0.5 rounded-full font-bold">OpenAI Parser V4</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between items-center bg-white/5 p-1.5 rounded border border-white/5">
                <span>Shweta Ladne - Resume.pdf</span>
                <span className="text-success-custom font-bold">98% Match</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-1.5 rounded border border-white/5">
                <span>John Doe - Senior Dev.pdf</span>
                <span className="text-warning-custom font-bold">76% Match</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-1.5 rounded border border-white/5">
                <span>Jane Smith - UI Designer.pdf</span>
                <span className="text-secondary-accent font-bold">88% Match</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'restaurant-management-system':
      return (
        <div className={baseClass + " bg-gradient-to-br from-neutral-900 to-stone-950"}>
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
          
          <div className="w-11/12 grid grid-cols-2 gap-2 text-[9px] text-white">
            <div className="bg-white/5 border border-white/10 rounded p-2 space-y-1">
              <div className="flex justify-between font-bold border-b border-white/10 pb-1">
                <span>Table 5 (Waiter API)</span>
                <span className="text-yellow-400">Order #12</span>
              </div>
              <div>• 1x Salmon Grill</div>
              <div>• 2x Iced Tea</div>
              <div className="text-right text-white/50 pt-1">Total: $42.50</div>
            </div>
            <div className="bg-white/5 border border-white/10 rounded p-2 space-y-1">
              <div className="flex justify-between font-bold border-b border-white/10 pb-1">
                <span>Kitchen Screen</span>
                <span className="text-green-400">Ready</span>
              </div>
              <div className="line-through text-white/40">• 2x Veg Burger</div>
              <div>• 1x Caesar Salad</div>
              <div className="text-success-custom pt-1 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-success-custom rounded-full animate-pulse" /> Dispatch
              </div>
            </div>
          </div>
        </div>
      );

    case 'job-portal-system':
      return (
        <div className={baseClass + " bg-gradient-to-br from-indigo-950 to-slate-900"}>
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:14px_14px]" />
          
          <div className="w-10/12 bg-white/10 border border-white/10 rounded-lg p-3 text-[10px] text-white space-y-2">
            <div className="flex items-center justify-between gap-1 bg-white/5 p-1 rounded-md">
              <span className="text-white/60">🔍 Filter: Next.js</span>
              <span className="bg-white/10 px-1.5 py-0.5 rounded text-[8px]">Remote</span>
            </div>
            <div className="space-y-1.5">
              <div className="bg-white/5 p-2 rounded hover:bg-white/10 transition-colors border border-white/5">
                <div className="flex justify-between font-semibold">
                  <span>Lead Full Stack Developer</span>
                  <span className="text-primary-accent">$120k - $150k</span>
                </div>
                <div className="text-white/50 text-[8px]">TechCorp • MongoDB • React</div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'campaign-management-dashboard':
      return (
        <div className={baseClass + " bg-zinc-950"}>
          <div className="w-5/6 bg-white/5 border border-white/10 rounded-lg p-3 text-[9px] text-white space-y-2">
            <div className="flex justify-between items-center">
              <span>Conversion Analytics</span>
              <span className="text-success-custom">+12.8% ROI</span>
            </div>
            {/* Mock chart grid bars */}
            <div className="h-16 flex items-end justify-between px-1 gap-1 border-b border-white/10">
              <div className="w-full bg-primary-accent/40 h-8 rounded-t" />
              <div className="w-full bg-primary-accent/60 h-12 rounded-t" />
              <div className="w-full bg-primary-accent/80 h-10 rounded-t" />
              <div className="w-full bg-primary-accent h-16 rounded-t" />
              <div className="w-full bg-secondary-accent h-14 rounded-t" />
            </div>
            <div className="flex justify-between text-[8px] text-white/50">
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
            </div>
          </div>
        </div>
      );

    case 'role-permission-management':
      return (
        <div className={baseClass + " bg-slate-950"}>
          <div className="w-5/6 bg-white/5 border border-white/10 rounded-lg p-3 text-[9px] text-white space-y-2">
            <div className="flex justify-between border-b border-white/10 pb-1 font-bold">
              <span>Access Policies</span>
              <span>RBAC Matrix</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center py-0.5">
                <span>Administrator (Super)</span>
                <span className="bg-success-custom/20 text-success-custom px-1.5 py-0.5 rounded text-[7px] border border-success-custom/30">All Modules</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span>Content Editor</span>
                <span className="bg-primary-accent/20 text-primary-accent px-1.5 py-0.5 rounded text-[7px] border border-primary-accent/30">Read / Write</span>
              </div>
              <div className="flex justify-between items-center py-0.5">
                <span>Guest Analyst</span>
                <span className="bg-white/10 text-white/70 px-1.5 py-0.5 rounded text-[7px]">Read Only</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'ai-chatbot':
      return (
        <div className={baseClass + " bg-zinc-900"}>
          <div className="w-10/12 h-5/6 bg-white/10 border border-white/10 rounded-lg flex flex-col text-[8px] text-white overflow-hidden">
            <div className="bg-white/5 p-1.5 border-b border-white/10 flex items-center justify-between">
              <span className="font-semibold">Support Desk AI Agent</span>
              <span className="w-1.5 h-1.5 bg-success-custom rounded-full animate-pulse" />
            </div>
            <div className="flex-1 p-2 space-y-2 overflow-y-auto">
              <div className="bg-white/5 p-1.5 rounded-lg max-w-[80%]">
                How do I configure n8n automations?
              </div>
              <div className="bg-primary-accent/25 border border-primary-accent/20 p-1.5 rounded-lg max-w-[85%] self-end ml-auto text-left">
                To connect n8n, create a new webhook node, fetch request payloads, and route items to your SQL integrations.
              </div>
            </div>
          </div>
        </div>
      );

    case 'portfolio-website':
      return (
        <div className={baseClass + " bg-neutral-900"}>
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:12px_12px]" />
          
          <div className="w-11/12 bg-white/5 border border-white/10 rounded-lg p-2.5 text-[8px] text-white/90 space-y-1">
            <div className="flex gap-1 items-center pb-1 border-b border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="ml-1 text-white/50 text-[7px]">shwetaladne.com</span>
            </div>
            <div className="pt-1">
              <div className="font-bold text-[10px] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Hi, I&apos;m Shweta</div>
              <p className="text-[7px] text-white/50">Full Stack Software Engineer & AI Developer</p>
              <div className="flex gap-1 pt-1.5">
                <span className="bg-white/5 px-1 py-0.5 rounded">Next.js 15</span>
                <span className="bg-white/5 px-1 py-0.5 rounded">TS</span>
                <span className="bg-white/5 px-1 py-0.5 rounded">Tailwind</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'analytics-dashboard':
      return (
        <div className={baseClass + " bg-stone-950"}>
          <div className="w-5/6 bg-white/5 border border-white/10 rounded-lg p-3 text-[9px] text-white space-y-2">
            <div className="flex justify-between items-center text-white/50">
              <span>Server Monitoring</span>
              <span className="text-white bg-white/10 px-1 py-0.5 rounded text-[7px]">WebSockets</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="bg-white/5 p-1.5 rounded text-center border border-white/5">
                <div className="text-[7px] text-white/40">CPU</div>
                <div className="font-bold text-success-custom">12.4%</div>
              </div>
              <div className="bg-white/5 p-1.5 rounded text-center border border-white/5">
                <div className="text-[7px] text-white/40">Memory</div>
                <div className="font-bold text-success-custom">48.2%</div>
              </div>
              <div className="bg-white/5 p-1.5 rounded text-center border border-white/5">
                <div className="text-[7px] text-white/40">Latency</div>
                <div className="font-bold text-primary-accent">1.2ms</div>
              </div>
            </div>
            <div className="flex justify-between items-center pt-1 border-t border-white/5 text-[7px] text-white/60">
              <span>Request status: 200 OK</span>
              <span>120 req/sec</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className={baseClass}>
          <span className="text-white/30 text-[10px] uppercase font-bold tracking-widest">{slug.replace(/-/g, ' ')}</span>
        </div>
      );
  }
};
