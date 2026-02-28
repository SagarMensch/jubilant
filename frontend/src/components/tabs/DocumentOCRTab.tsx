import React from 'react';
import { UploadCloud, CheckCircle, FileText, Play, AlertCircle, Loader2 } from 'lucide-react';

interface DocumentOCRTabProps {
    isUploading: boolean;
    ocrResult: any;
    error: string | null;
    formatKey: (key: string) => string;
    renderDataValue: (key: string, value: any) => React.ReactNode;
    transferOcrToProcess: () => void;
    handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const DocumentOCRTab: React.FC<DocumentOCRTabProps> = ({
    isUploading,
    ocrResult,
    error,
    formatKey,
    renderDataValue,
    transferOcrToProcess,
    handleFileUpload
}) => {
    return (
        <div className="bg-white border text-center border-gray-100 rounded-xl p-12 shadow-sm">
            <h2 className="text-xl font-bold text-teal-800 mb-2 flex items-center justify-center">
                <UploadCloud className="w-6 h-6 mr-2" /> Document OCR Extraction
                <span className="ml-3 px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 text-xs rounded font-mono">AI Scanner</span>
            </h2>
            <p className="text-gray-500 mb-8">Upload an invoice PDF for automated OCR data extraction.</p>

            <div className={`border-2 border-dashed rounded-xl p-16 transition-colors relative
        ${isUploading ? 'border-teal-400 bg-teal-50' : 'border-gray-300 bg-gray-50 hover:border-teal-500 hover:bg-white'}`}>

                <input
                    type="file"
                    accept="application/pdf,image/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                />

                <div className="flex flex-col items-center justify-center pointer-events-none">
                    {isUploading ? (
                        <Loader2 className="w-12 h-12 text-teal-600 animate-spin mb-4" />
                    ) : (
                        <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />
                    )}
                    <span className="text-lg font-medium text-gray-700">
                        {isUploading ? 'Extracting with AI Scanner...' : 'Drop invoice PDF here or click to upload'}
                    </span>
                    <span className="text-sm text-gray-400 mt-2">AI Scanner will extract: Vendor, Amount, PO, Line Items</span>
                </div>
            </div>

            {ocrResult && (
                <div className="mt-8 text-left animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <CheckCircle className="w-5 h-5 text-emerald-500 mr-2" />
                        Extraction Complete
                    </h3>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
                        <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                            <h4 className="font-bold text-gray-800 flex items-center">
                                <FileText className="w-5 h-5 text-teal-600 mr-2" /> Extracted Document Fields
                            </h4>
                        </div>
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 max-h-[500px] overflow-y-auto custom-scrollbar">
                            {ocrResult && Object.entries(ocrResult).filter(([k]) => k !== 'raw_text').map(([key, value]) => {
                                const isFullWidth = Array.isArray(value) || (typeof value === 'object' && value !== null) || (typeof value === 'string' && value.length > 50);
                                return (
                                    <div key={key} className={`${isFullWidth ? 'md:col-span-2' : ''}`}>
                                        <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2">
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

                    <button
                        onClick={transferOcrToProcess}
                        className="bg-teal-700 hover:bg-teal-800 text-white px-6 py-3 rounded-lg font-semibold shadow-sm transition-all flex items-center mx-auto"
                    >
                        <Play className="w-5 h-5 mr-2" /> Process Extracted Invoice
                    </button>
                </div>
            )}

            {error && (
                <div className="mt-6 p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 mr-2" /> {error}
                </div>
            )}
        </div>
    );
};
