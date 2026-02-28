import React from 'react';
import { Cpu, FileText, ChevronRight, ShieldCheck, Database, FileDigit } from 'lucide-react';

const IntakeParserAgent = () => (
    <div className="md:col-span-3 lg:col-span-4 bg-[#0f62fe] rounded-3xl p-8 text-white flex flex-col min-h-[300px] relative overflow-hidden group border border-[#3c80ff]">
        <div className="z-10 text-left mb-auto">
            <h3 className="text-2xl font-black mb-1">Intake Parser</h3>
            <p className="font-bold text-white/70 text-sm uppercase tracking-wider">Unstructured &rarr; Structured</p>
        </div>
        <div className="bg-black/40 rounded-xl p-5 text-sm font-bold text-white z-10 mt-6 border border-white/10 shadow-inner flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <span className="bg-white/10 px-2 py-1 rounded">Raw PDF / Email</span>
                <ChevronRight className="w-4 h-4 text-[#ffd500]" />
            </div>
            <div className="flex items-center justify-between pl-4 border-l-2 border-white/20">
                <ChevronRight className="w-4 h-4 text-[#00d632]" />
                <span className="bg-white/10 px-2 py-1 rounded w-full ml-3 text-right">Extract Header Data</span>
            </div>
            <div className="flex items-center justify-between pl-4 border-l-2 border-white/20">
                <ChevronRight className="w-4 h-4 text-[#00d632]" />
                <span className="bg-white/10 px-2 py-1 rounded w-full ml-3 text-right">Extract Line Items</span>
            </div>
        </div>
    </div>
);

const GLCoderAgent = () => (
    <div className="md:col-span-3 lg:col-span-4 bg-[#111] rounded-3xl p-8 text-white flex flex-col min-h-[300px] border border-white/10 group group-hover:border-[#ffd500]">
        <div className="text-left mb-auto">
            <h3 className="text-2xl font-black mb-1 text-[#ffd500]">GL Coder</h3>
            <p className="font-bold text-white/50 text-sm uppercase tracking-wider">Machine Learning Predictor</p>
        </div>
        <div className="mt-6 bg-[#000] rounded-xl p-4 font-mono text-xs text-white/80 border border-white/5 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-2 text-[#00d632] animate-pulse">● Live</div>
            <p className="text-gray-500">{"// RandomForest Classifier"}</p>
            <p className="flex mt-1"><span className="text-purple-400 mr-2">def</span> <span className="text-blue-400">predict_gl</span>(item):</p>
            <p className="pl-4 mt-1">features = extract(item)</p>
            <p className="pl-4">return model.predict(features)</p>
            <div className="mt-3 pt-3 border-t border-white/10 flex justify-between">
                <span>Confidence:</span>
                <span className="text-[#00d632] font-bold">99.4%</span>
            </div>
        </div>
    </div>
);

const ThreeWayMatchAgent = () => (
    <div className="md:col-span-3 lg:col-span-4 bg-white rounded-3xl p-8 text-black flex flex-col min-h-[300px] group border-4 border-black">
        <div className="text-left mb-auto">
            <h3 className="text-2xl font-black mb-1">3-Way Match</h3>
            <p className="font-bold text-black/50 text-sm uppercase tracking-wider">Semantic Verification</p>
        </div>
        <div className="mt-6 bg-black/5 rounded-xl p-3 border border-black/10">
            <div className="flex border-b border-black/10 pb-2 mb-2 px-1 font-bold text-xs text-black/40 uppercase">
                <div className="flex-1">Source</div>
                <div className="w-16 text-right">Status</div>
            </div>
            <div className="flex items-center px-1 mb-2">
                <FileDigit className="w-4 h-4 mr-2 text-blue-600" />
                <div className="flex-1 text-sm font-bold truncate">Invoice Data</div>
                <div className="w-16 flex justify-end"><div className="w-2 h-2 rounded-full bg-green-500"></div></div>
            </div>
            <div className="flex items-center px-1 mb-2">
                <FileText className="w-4 h-4 mr-2 text-purple-600" />
                <div className="flex-1 text-sm font-bold truncate">Purchase Order</div>
                <div className="w-16 flex justify-end"><div className="w-2 h-2 rounded-full bg-green-500"></div></div>
            </div>
            <div className="flex items-center px-1">
                <Database className="w-4 h-4 mr-2 text-amber-600" />
                <div className="flex-1 text-sm font-bold truncate">Goods Receipt</div>
                <div className="w-16 flex justify-end"><div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></div></div>
            </div>
        </div>
    </div>
);

const ComplianceAgent = () => (
    <div className="md:col-span-4 lg:col-span-4 bg-[#1a1a1a] rounded-3xl p-8 text-white flex flex-col min-h-[250px] border border-white/10 group group-hover:border-[#00d632]">
        <div className="text-left mb-auto">
            <h3 className="text-2xl font-black mb-1 text-[#00d632]">Compliance Cop</h3>
            <p className="font-bold text-white/50 text-sm uppercase tracking-wider">Regulatory Check</p>
        </div>
        <div className="mt-8 flex justify-between items-end">
            <ShieldCheck className="w-16 h-16 text-white/20 group-hover:text-[#00d632] transition-colors drop-shadow-md stroke-1 fill-current" />
            <div className="text-right">
                <span className="block text-3xl font-black">204</span>
                <span className="text-xs font-bold text-white/40 uppercase">Rules Checked</span>
            </div>
        </div>
    </div>
);

const DuplicateAgent = () => (
    <div className="md:col-span-4 lg:col-span-4 bg-[#ffd500] rounded-3xl p-8 text-black flex flex-col min-h-[250px] group border border-[#cca100]">
        <div className="text-left mb-auto">
            <h3 className="text-2xl font-black mb-1">Latent Duplicate</h3>
            <p className="font-bold text-black/60 text-sm uppercase tracking-wider">Multi-Factor Scan</p>
        </div>
        <div className="mt-8 bg-black/5 rounded-xl p-4 border border-black/10">
            <div className="space-y-4 text-sm font-bold">
                <div className="flex justify-between items-center text-black/80">
                    <span>Exact Match Scan</span>
                    <span className="bg-[#111] text-white px-2 py-0.5 rounded text-xs">Passed</span>
                </div>
                <div className="flex justify-between items-center text-black/80">
                    <span>Fuzzy Logic Scan</span>
                    <span className="bg-[#111] text-white px-2 py-0.5 rounded text-xs">Passed</span>
                </div>
            </div>
        </div>
    </div>
);

const ITCAgent = () => (
    <div className="md:col-span-4 lg:col-span-4 bg-[#1a1a1a] rounded-3xl p-8 text-white flex flex-col min-h-[250px] border border-white/10 group group-hover:border-[#0f62fe]">
        <div className="text-left mb-auto">
            <h3 className="text-2xl font-black mb-1 text-[#0f62fe]">ITC Recon</h3>
            <p className="font-bold text-white/50 text-sm uppercase tracking-wider">Vendor Trust Scoring</p>
        </div>
        <div className="mt-8 flex flex-col text-sm font-bold bg-white/5 p-4 rounded-lg border border-white/10">
            <div className="flex justify-between mb-2 pb-2 border-b border-white/10">
                <span className="text-gray-400">Historical Trust:</span>
                <span className="text-[#00d632]">High</span>
            </div>
            <div className="flex justify-between">
                <span className="text-gray-400">Action:</span>
                <span className="text-white">Auto-Submit ITC</span>
            </div>
        </div>
    </div>
);

export const AgentSwarmVisualization: React.FC = () => {
    return (
        <div className="mb-20">
            <div className="flex items-center justify-between mb-8 border-b border-white/20 pb-4">
                <h2 className="text-3xl font-black text-white tracking-tight flex items-center gap-3">
                    <Cpu className="w-8 h-8 text-[#00d632]" />
                    Swarm Execution Metrics
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
                <IntakeParserAgent />
                <GLCoderAgent />
                <ThreeWayMatchAgent />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 mt-6">
                <ComplianceAgent />
                <DuplicateAgent />
                <ITCAgent />
            </div>
        </div>
    );
};
