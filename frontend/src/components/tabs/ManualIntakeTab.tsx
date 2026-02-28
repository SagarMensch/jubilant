import React from 'react';
import { List, Loader2, CheckCircle } from 'lucide-react';

interface ManualIntakeTabProps {
    intakeForm: any;
    setIntakeForm: any;
    handleIntakeSubmit: () => void;
    isIntaking: boolean;
    intakeResult: any;
}

export const ManualIntakeTab: React.FC<ManualIntakeTabProps> = ({
    intakeForm,
    setIntakeForm,
    handleIntakeSubmit,
    isIntaking,
    intakeResult
}) => {
    return (
        <div className="bg-white border border-gray-100 rounded-xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="bg-gray-50/80 px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-bold text-gray-900 flex items-center">
                    <List className="w-5 h-5 mr-2 text-[#0f62fe] fill-current drop-shadow-md stroke-1" /> Manual Document Intake
                </h2>
            </div>

            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Vendor Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0f62fe] focus:border-[#0f62fe] outline-none text-sm text-gray-900 placeholder-gray-300"
                            placeholder="e.g. Honda Components Ltd"
                            value={intakeForm.vendor_name || ''}
                            onChange={e => setIntakeForm({ ...intakeForm, vendor_name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                        <input
                            type="number"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0f62fe] focus:border-[#0f62fe] outline-none text-sm text-gray-900 placeholder-gray-300"
                            placeholder="e.g. 150000"
                            value={intakeForm.amount || ''}
                            onChange={e => setIntakeForm({ ...intakeForm, amount: e.target.value })}
                        />
                    </div>
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0f62fe] focus:border-[#0f62fe] outline-none text-sm text-gray-900 placeholder-gray-300"
                            placeholder="e.g. Steel fasteners"
                            value={intakeForm.description || ''}
                            onChange={e => setIntakeForm({ ...intakeForm, description: e.target.value })}
                        />
                    </div>
                </div>

                <button
                    onClick={handleIntakeSubmit}
                    disabled={isIntaking}
                    className={`mt-6 w-full md:w-auto px-6 py-3 rounded-lg font-bold flex items-center justify-center transition-all 
            ${isIntaking ? 'bg-blue-100 text-[#0f62fe] cursor-not-allowed' : 'bg-[#0f62fe] hover:bg-blue-700 text-white shadow-sm hover:shadow-md'}`}
                >
                    {isIntaking ? (
                        <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Ingesting to MAS...</>
                    ) : (
                        'Submit Intake'
                    )}
                </button>

                {intakeResult && (
                    <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 animate-in fade-in">
                        <p className="font-bold flex items-center"><CheckCircle className="w-5 h-5 mr-2 text-emerald-600 fill-current drop-shadow-md stroke-1" /> Intake Successful</p>
                        <pre className="mt-2 text-xs text-emerald-700 overflow-x-auto bg-emerald-100/50 p-3 rounded-lg border border-emerald-200">{JSON.stringify(intakeResult, null, 2)}</pre>
                    </div>
                )}
            </div>
        </div>
    );
};
