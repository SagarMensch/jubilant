import React from 'react';

interface KPITrackerProps {
    kpis: {
        stp_rate: string;
        gl_accuracy: string;
        cycle_time: string;
        duplicates_caught: number;
    };
}

export const KPITracker: React.FC<KPITrackerProps> = ({ kpis }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {/* Card 1: STP Rate */}
            <div className="bg-[#00d632] rounded-3xl p-8 shadow-sm flex flex-col justify-between aspect-square relative overflow-hidden group hover:scale-[1.02] transition-transform">
                <h3 className="text-black font-extrabold text-2xl leading-tight z-10 text-left">Straight Through<br />Processing</h3>
                <div className="mt-auto z-10 flex flex-col items-start text-left">
                    <span className="text-black text-6xl font-black tracking-tighter">{kpis.stp_rate}</span>
                    <span className="text-black/70 font-bold text-sm mt-1 uppercase tracking-widest">Rate</span>
                </div>
                <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-black/10 rounded-full blur-2xl"></div>
            </div>

            {/* Card 2: GL Accuracy */}
            <div className="bg-[#111] rounded-3xl p-8 shadow-xl flex flex-col justify-between aspect-square group hover:scale-[1.02] transition-transform box-border border border-white/10">
                <h3 className="text-white font-extrabold text-2xl leading-tight text-left">Automated GL<br />Accuracy</h3>
                <div className="mt-auto flex flex-col items-start text-left">
                    <span className="text-white text-6xl font-black tracking-tighter">{kpis.gl_accuracy}</span>
                    <div className="w-full bg-white/20 h-2 mt-4 rounded-full overflow-hidden">
                        <div className="bg-[#0f62fe] h-full" style={{ width: kpis.gl_accuracy }}></div>
                    </div>
                </div>
            </div>

            {/* Card 3: Cycle Time */}
            <div className="bg-white rounded-[2rem] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black flex flex-col justify-between aspect-square group hover:translate-x-1 hover:-translate-y-1 transition-transform">
                <h3 className="text-black font-extrabold text-2xl leading-tight text-left">Average<br />Cycle Time</h3>
                <div className="mt-auto flex flex-col items-start text-left">
                    <div className="flex items-baseline space-x-1">
                        <span className="text-black text-6xl font-black tracking-tighter">{kpis.cycle_time.replace('s', '')}</span>
                        <span className="text-black font-bold text-xl">sec</span>
                    </div>
                    <span className="text-gray-500 font-bold text-sm mt-1 uppercase tracking-widest">Per Invoice</span>
                </div>
            </div>

            {/* Card 4: Duplicates */}
            <div className="bg-[#ffd500] rounded-3xl p-8 shadow-sm flex flex-col justify-between aspect-square relative overflow-hidden group hover:scale-[1.02] transition-transform">
                <h3 className="text-black font-extrabold text-2xl leading-tight z-10 text-left">Anomalies<br />Detected</h3>
                <div className="absolute top-6 right-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-black fill-black/10"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                </div>
                <div className="mt-auto z-10 flex flex-col items-start text-left">
                    <span className="text-black text-7xl font-black tracking-tighter">{kpis.duplicates_caught}</span>
                    <span className="text-black/70 font-bold text-sm mt-1 uppercase tracking-widest">Caught</span>
                </div>
            </div>
        </div>
    );
};
