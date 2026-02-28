import React from 'react';
import { Loader2, RefreshCw, CheckCircle, AlertCircle, ChevronRight, Cpu } from 'lucide-react';

interface ProcessInvoiceTabProps {
    invoiceForm: any;
    setInvoiceForm: any;
    handleProcess: () => void;
    isProcessing: boolean;
    processResult: any;
    activeStageTab: string;
    setActiveStageTab: any;
    agentIcons: Record<string, React.ReactNode>;
    formatKey: (key: string) => string;
    renderDataValue: (key: string, value: any) => React.ReactNode;
}

export const ProcessInvoiceTab: React.FC<ProcessInvoiceTabProps> = ({
    invoiceForm,
    setInvoiceForm,
    handleProcess,
    isProcessing,
    processResult,
    activeStageTab,
    setActiveStageTab,
    agentIcons,
    formatKey,
    renderDataValue
}) => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Input Form */}
            <div className="lg:col-span-1 border border-gray-200 bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-black mb-2">Process Through MAS</h2>
                <p className="text-sm text-gray-500 mb-6">Submit invoice to the agents for autonomous execution</p>

                <div className="space-y-4">
                    {[
                        { id: 'id', label: 'Invoice ID', type: 'text', placeholder: 'e.g. INV-2024-001' },
                        { id: 'vendor_name', label: 'Vendor Name', type: 'text', placeholder: 'e.g. Honda Components Ltd' },
                        { id: 'amount', label: 'Amount', type: 'number', placeholder: 'e.g. 150000' },
                        { id: 'description', label: 'Description', type: 'text', placeholder: 'e.g. Steel fasteners' },
                        { id: 'po_number', label: 'PO Number (Optional)', type: 'text', placeholder: 'e.g. PO-2024-001' },
                        { id: 'po_amount', label: 'PO Amount', type: 'number', placeholder: 'e.g. 145000' },
                        { id: 'ses_number', label: 'SES Number (Optional)', type: 'text', placeholder: 'e.g. SES-001' }
                    ].map((field) => (
                        <div key={field.id}>
                            <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                            <input
                                type={field.type}
                                placeholder={field.placeholder}
                                className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#0f62fe] focus:border-[#0f62fe] outline-none transition-shadow text-sm text-gray-900 placeholder-gray-300"
                                value={(invoiceForm as any)[field.id] || ''}
                                onChange={(e) => setInvoiceForm({ ...invoiceForm, [field.id]: field.type === 'number' && e.target.value ? parseFloat(e.target.value) : e.target.value })}
                            />
                        </div>
                    ))}

                    <button
                        onClick={handleProcess}
                        disabled={isProcessing}
                        className={`mt-4 w-full flex justify-center items-center py-3.5 px-4 rounded-lg font-bold shadow-sm text-sm transition-all
              ${isProcessing ? 'bg-blue-100 text-[#0f62fe] cursor-not-allowed' : 'bg-[#0f62fe] hover:bg-blue-700 text-white hover:shadow-md'}`}
                    >
                        {isProcessing ? (
                            <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Executing Pipeline...</>
                        ) : 'Process Through MAS'}
                    </button>
                </div>
            </div>

            {/* Orchestrator Output */}
            <div className="lg:col-span-2">
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm min-h-full">
                    <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-100">
                        <div>
                            <h2 className="text-lg font-bold text-gray-900">Processing Result</h2>
                            <p className="text-sm text-gray-500 mt-1">Multi-Agent Orchestration Log</p>
                        </div>
                        {processResult && (
                            <span className={`px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase shadow-sm border
                ${processResult.final_status === 'processed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : processResult.final_status === 'error' ? 'bg-red-50 text-red-700 border-red-200'
                                        : 'bg-amber-50 text-amber-700 border-amber-200'}
              `}>
                                {processResult.final_status}
                            </span>
                        )}
                    </div>

                    {!processResult && !isProcessing && (
                        <div className="text-center py-20 text-gray-400">
                            <RefreshCw className="w-12 h-12 mx-auto mb-4 opacity-20" />
                            <p>Enter invoice details and click Process to launch the multi-agent swarms.</p>
                        </div>
                    )}

                    {isProcessing && (
                        <div className="text-center py-20 text-[#0f62fe]">
                            <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin" />
                            <p className="font-medium animate-pulse">Running Autonomous Agents...</p>
                        </div>
                    )}

                    {processResult && !isProcessing && processResult.stages && (
                        <div className="space-y-6">
                            {/* Pipeline Map */}
                            <div className="flex items-center space-x-2 overflow-x-auto pb-2 custom-scrollbar">
                                {processResult.stages.map((step: any, idx: number) => (
                                    <React.Fragment key={step.stage}>
                                        <button
                                            onClick={() => setActiveStageTab(step.stage)}
                                            className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap border
                        ${activeStageTab === step.stage
                                                    ? 'bg-teal-700 text-white border-teal-800 shadow-md'
                                                    : step.status === 'completed'
                                                        ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border-emerald-200'
                                                        : step.status === 'blocked'
                                                            ? 'bg-rose-50 text-rose-800 hover:bg-rose-100 border-rose-200'
                                                            : 'bg-gray-100 text-gray-500 border-gray-200'
                                                }`}
                                        >
                                            {step.status === 'completed' && activeStageTab !== step.stage && <CheckCircle className="w-4 h-4 mr-1 opacity-70" />}
                                            {step.status === 'blocked' && activeStageTab !== step.stage && <AlertCircle className="w-4 h-4 mr-1 opacity-70" />}
                                            <span className="capitalize">{step.stage.replace('_', ' ')}</span>
                                        </button>
                                        {idx < processResult.stages.length - 1 && <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />}
                                    </React.Fragment>
                                ))}
                            </div>

                            {/* Stage Payload Viewer */}
                            {processResult.stages.map((step: any) => {
                                if (step.stage !== activeStageTab) return null;
                                return (
                                    <div key={step.stage} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                                        <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col min-h-[400px]">
                                            {/* Header */}
                                            <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-200 flex justify-between items-center rounded-t-xl">
                                                <div className="flex items-center space-x-3">
                                                    <div className={`p-2 rounded-lg ${step.status === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                                        {agentIcons[step.stage] || <Cpu className="w-5 h-5" />}
                                                    </div>
                                                    <h4 className="font-bold text-gray-900 capitalize text-lg tracking-tight">
                                                        {step.stage.replace('_', ' ')} Insights
                                                    </h4>
                                                </div>
                                                <span className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border shadow-sm ${step.status === 'completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-rose-50 text-rose-700 border-rose-200'
                                                    }`}>
                                                    {step.status}
                                                </span>
                                            </div>

                                            {/* Dynamic Data Grid */}
                                            <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-white rounded-b-xl">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                                                    {step.result && Object.entries(step.result).filter(([k]) => k !== 'raw_text').map(([key, value]) => {
                                                        const isFullWidth = Array.isArray(value) || (typeof value === 'object' && value !== null) || (typeof value === 'string' && value.length > 50);

                                                        return (
                                                            <div key={key} className={`${isFullWidth ? 'md:col-span-2' : ''} group`}>
                                                                <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2 flex items-center">
                                                                    {formatKey(key)}
                                                                </div>
                                                                <div className="text-sm">
                                                                    {renderDataValue(key, value)}
                                                                </div>
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
