import React from 'react';
import { History, RefreshCw, Loader2, List, CheckCircle, AlertCircle } from 'lucide-react';

interface HistoryTabProps {
    isLoadingHistory: boolean;
    historyData: any[];
    setIsLoadingHistory: (loading: boolean) => void;
    setHistoryData: (data: any[]) => void;
    apiBase: string;
}

export const HistoryTab: React.FC<HistoryTabProps> = ({
    isLoadingHistory,
    historyData,
    setIsLoadingHistory,
    setHistoryData,
    apiBase
}) => {
    return (
        <div className="bg-white border text-left border-gray-100 rounded-xl shadow-sm overflow-hidden">
            <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                <h2 className="text-lg font-bold text-gray-900 flex items-center">
                    <History className="w-5 h-5 mr-2 text-teal-600" /> Processing History
                </h2>
                <button
                    onClick={() => {
                        setIsLoadingHistory(true);
                        fetch(`${apiBase}/api/history`)
                            .then(res => res.json())
                            .then(data => setHistoryData(data))
                            .catch(err => console.error("Failed to refresh history:", err))
                            .finally(() => setIsLoadingHistory(false));
                    }}
                    className="text-sm flex items-center text-teal-700 font-semibold bg-teal-50 px-3 py-1.5 rounded-lg border border-teal-200 hover:bg-teal-100 transition-colors"
                    disabled={isLoadingHistory}
                >
                    <RefreshCw className={`w-4 h-4 mr-1.5 ${isLoadingHistory ? 'animate-spin' : ''}`} /> Refresh
                </button>
            </div>

            <div className="overflow-x-auto">
                {isLoadingHistory ? (
                    <div className="flex flex-col items-center justify-center py-20">
                        <Loader2 className="w-10 h-10 text-teal-600 animate-spin mb-4" />
                        <p className="text-gray-500 font-medium">Loading history...</p>
                    </div>
                ) : historyData.length === 0 ? (
                    <div className="text-center py-20 text-gray-400">
                        <List className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>No invoices processed yet.</p>
                    </div>
                ) : (
                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-400 uppercase bg-gray-50 font-bold tracking-wider">
                            <tr>
                                <th scope="col" className="px-6 py-4">Invoice ID</th>
                                <th scope="col" className="px-6 py-4">Vendor</th>
                                <th scope="col" className="px-6 py-4 text-center">Status</th>
                                <th scope="col" className="px-6 py-4 text-center">GL Code</th>
                                <th scope="col" className="px-6 py-4 text-center">STP</th>
                                <th scope="col" className="px-6 py-4 text-right">Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {historyData.map((row, idx) => (
                                <tr key={idx} className="bg-white border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-semibold text-gray-900">{row.invoice_id}</td>
                                    <td className="px-6 py-4 font-medium">{row.vendor}</td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`px-2.5 py-1 rounded inline-flex text-xs font-bold uppercase tracking-wider ${row.status === 'processed' ? 'bg-emerald-100 text-emerald-700' : row.status === 'error' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
                                            {row.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center font-mono text-gray-600 text-xs">
                                        {row.gl_code && row.gl_code !== '-' ? <span className="bg-gray-100 px-2 py-1 rounded">{row.gl_code}</span> : '-'}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        {row.stp ? (
                                            <CheckCircle className="w-5 h-5 text-emerald-500 mx-auto" />
                                        ) : (
                                            <AlertCircle className="w-5 h-5 text-rose-500 mx-auto" />
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right tabular-nums text-gray-400">
                                        {row.processing_time}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};
