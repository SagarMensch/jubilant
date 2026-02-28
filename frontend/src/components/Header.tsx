import React from 'react';

export const Header: React.FC = () => {
    return (
        <div className="bg-[#050505] text-white py-14 px-8 flex flex-col items-center justify-center text-center border-b-[12px] border-[#00d632] relative overflow-hidden">
            {/* Abstract Background Grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

            {/* Translucent Logo Card */}
            <div className="bg-white/40 backdrop-blur-xl border border-white/40 rounded-3xl p-6 mb-8 shadow-2xl z-10">
                <img
                    src="https://i.postimg.cc/1Xpx0wmm/Picture1-removebg-preview-(1).png"
                    alt="SequelString AI Logo"
                    className="h-20 object-contain drop-shadow-lg"
                />
            </div>

            <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-4 z-10 flex items-center gap-3 font-[ui-sans-serif,system-ui,sans-serif]">
                Sequel<span className="text-[#0f62fe]">GL</span>
            </h1>
            <p className="text-[#00d632] font-black text-xl uppercase tracking-[0.2em] z-10 bg-black/50 px-4 py-1 rounded">Cognitive Financial Intelligence</p>
        </div>
    );
};
