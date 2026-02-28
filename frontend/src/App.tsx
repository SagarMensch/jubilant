import React, { useState, useEffect } from 'react';
import {
  FileText, Cpu, Receipt, Scale, Play, UploadCloud, List, History, CheckCircle, AlertCircle
} from 'lucide-react';
import { Header } from './components/Header';
import { KPITracker } from './components/KPITracker';
import { AgentSwarmVisualization } from './components/AgentSwarmVisualization';
import { ProcessInvoiceTab } from './components/tabs/ProcessInvoiceTab';
import { DocumentOCRTab } from './components/tabs/DocumentOCRTab';
import { ManualIntakeTab } from './components/tabs/ManualIntakeTab';
import { HistoryTab } from './components/tabs/HistoryTab';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

const agentIcons: Record<string, React.ReactNode> = {
  intake: <FileText className="w-5 h-5 text-emerald-600 fill-current drop-shadow-md stroke-1" />,
  po_matching: <CheckCircle className="w-5 h-5 text-emerald-600 fill-current drop-shadow-md stroke-1" />,
  ses_check: <CheckCircle className="w-5 h-5 text-emerald-600 fill-current drop-shadow-md stroke-1" />,
  gl_coding: <Cpu className="w-5 h-5 text-emerald-600 fill-current drop-shadow-md" />,
  variance_check: <Scale className="w-5 h-5 text-emerald-600 fill-current drop-shadow-md stroke-1" />,
  duplicate_check: <AlertCircle className="w-5 h-5 text-rose-600 fill-current drop-shadow-md stroke-1" />,
  itc_reconciliation: <Receipt className="w-5 h-5 text-blue-600 fill-current drop-shadow-md stroke-1" />
};

const formatKey = (key: string) => {
  return key.split('_').map(word =>
    ['itc', 'gl', 'po', 'ses'].includes(word.toLowerCase())
      ? word.toUpperCase() // Force uppercase for known acronyms
      : word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ');
};

const renderDataValue = (key: string, value: any) => {
  if (value === null || value === undefined) return <span className="text-gray-400 italic">Not available</span>;
  if (typeof value === 'boolean') {
    if (key === 'requires_human_review') {
      return <span className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-sm border ${value ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'}`}>{value ? 'Yes' : 'No'}</span>;
    }
    return <span className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-sm border ${value ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-50 text-gray-600 border-gray-200'}`}>{value ? 'Yes' : 'No'}</span>;
  }
  if (typeof value === 'number') {
    if (key.includes('confidence') || key.includes('score') || key.includes('probability')) {
      const perc = value <= 1 ? value * 100 : value;
      return (
        <div className="flex items-center max-w-[200px]">
          <div className="w-full bg-gray-100 rounded-full h-2 mr-3 overflow-hidden border border-gray-200">
            <div className={`h-full rounded-full ${perc > 80 ? 'bg-emerald-500' : perc > 50 ? 'bg-amber-400' : 'bg-rose-500'}`} style={{ width: `${perc}%` }}></div>
          </div>
          <span className="font-bold text-gray-700 tabular-nums">{perc.toFixed(1)}%</span>
        </div>
      );
    }
    if (key.includes('amount') || key.includes('variance') || key.includes('price')) {
      return <span className="font-bold text-gray-900 tabular-nums">₹{value.toLocaleString()}</span>;
      return <span className="font-bold text-gray-900 tabular-nums">$ {value.toLocaleString()}</span>;
    }
    return <span className="font-semibold text-gray-900">{value}</span>;
  }
  if (typeof value === 'string') {
    const lowerVal = value.toLowerCase();
    if (['success', 'completed', 'approved', 'match', 'true', 'travel', 'service', 'goods'].includes(lowerVal)) {
      return <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-sm font-semibold border border-emerald-200 shadow-sm capitalize">{value.replace(/_/g, ' ')}</span>;
    }
    if (['missing', 'error', 'rejected', 'failed', 'duplicate', 'variance'].includes(lowerVal)) {
      return <span className="px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 text-sm font-semibold border border-rose-200 shadow-sm capitalize">{value.replace(/_/g, ' ')}</span>;
    }

    // Capitalize and replace underscores for regular strings (like "random_forest" or "non_po")
    const formattedString = value.split('_').map(word =>
      ['itc', 'gl', 'po', 'ses'].includes(word.toLowerCase())
        ? word.toUpperCase() // Keep abbreviations uppercase
        : word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');

    return <span className="font-medium text-gray-800 break-words">{formattedString}</span>;
  }
  if (Array.isArray(value)) {
    if (value.length === 0) return <span className="text-gray-400 italic font-medium">Empty list</span>;
    if (typeof value[0] === 'object') {
      return <div className="space-y-2 mt-2 w-full">
        {value.map((item, i) => (
          <div key={i} className="text-xs bg-white p-3 border border-gray-200 rounded-lg shadow-sm grid grid-cols-2 gap-2">
            {Object.entries(item).map(([k, v]) => (
              <div key={k} className="flex flex-col">
                <span className="text-gray-400 font-semibold uppercase tracking-wider text-[10px] mb-0.5">{k}</span>
                <span className="font-medium text-gray-800 truncate">{String(v)}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    }
    return <div className="flex flex-wrap gap-1.5 mt-1">{value.map((v, i) => <span key={i} className="px-2.5 py-1 bg-white shadow-sm rounded-md text-xs font-semibold text-gray-700 border border-gray-200">{String(v)}</span>)}</div>
  }
  if (typeof value === 'object') {
    return <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-xs w-full overflow-x-auto"><pre className="text-gray-600">{JSON.stringify(value, null, 2)}</pre></div>
  }
  return <span className="text-gray-500 italic">Unknown format</span>;
};

export default function App() {
  // Main Tab Navigation
  const [mainTab, setMainTab] = useState<'upload' | 'intake' | 'process' | 'history'>('upload');

  // KPI State
  const [kpis, setKpis] = useState({
    stp_rate: '0%',
    gl_accuracy: '0%',
    cycle_time: '< 2m',
    duplicates_caught: 0
  });

  // Fetch KPIs on load
  useEffect(() => {
    fetch(`${API_BASE}/api/kpis`)
      .then(res => res.json())
      .then(data => setKpis(data))
      .catch(err => console.error("Failed to load KPIs:", err));
  }, []);

  // Process State
  const [activeStageTab, setActiveStageTab] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processResult, setProcessResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  // OCR Upload State
  const [isUploading, setIsUploading] = useState(false);
  const [ocrResult, setOcrResult] = useState<any>(null);

  // History State
  const [historyData, setHistoryData] = useState<any[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(false);

  // Fetch History on Tab Change
  useEffect(() => {
    if (mainTab === 'history') {
      setIsLoadingHistory(true);
      fetch(`${API_BASE}/api/history`)
        .then(res => res.json())
        .then(data => setHistoryData(data))
        .catch(err => console.error("Failed to load history:", err))
        .finally(() => setIsLoadingHistory(false));
    }
  }, [mainTab]);

  // Form State
  const [invoiceForm, setInvoiceForm] = useState({
    id: '',
    vendor_name: '',
    amount: '',
    description: '',
    po_number: '',
    po_amount: '',
    ses_number: ''
  });

  // Intake State
  const [intakeForm, setIntakeForm] = useState({
    vendor_name: '',
    amount: '',
    description: '',
    source: 'email'
  });
  const [isIntaking, setIsIntaking] = useState(false);
  const [intakeResult, setIntakeResult] = useState<any>(null);

  const handleIntakeSubmit = async () => {
    try {
      setIsIntaking(true);
      const response = await fetch(`${API_BASE}/api/intake`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...intakeForm,
          vendor_id: `V-${Math.floor(Math.random() * 1000)}`,
          amount: parseFloat(intakeForm.amount as string) || 0,
          line_items: []
        })
      });
      const data = await response.json();
      setIntakeResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to submit intake');
    } finally {
      setIsIntaking(false);
    }
  };

  const handleProcess = async () => {
    try {
      setIsProcessing(true);
      setError(null);
      setProcessResult(null);

      const payload = { ...invoiceForm, date: new Date().toISOString() };
      if (!payload.po_number) (payload as any).po_number = null;
      if (!payload.po_amount) (payload as any).po_amount = 0;
      if (!payload.ses_number) (payload as any).ses_number = null;

      const response = await fetch(`${API_BASE}/api/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();
      setProcessResult(data);
      if (data.stages && data.stages.length > 0) setActiveStageTab(data.stages[0].stage);

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to process invoice');
    } finally {
      setIsProcessing(false);
      // Refresh KPIs after processing
      fetch(`${API_BASE}/api/kpis`)
        .then(res => res.json())
        .then(data => setKpis(data))
        .catch(err => console.error("Failed to refresh KPIs:", err));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setError(null);
      setOcrResult(null);

      const formData = new FormData();
      formData.append('file', file);

      const response = await fetch(`${API_BASE}/api/ocr`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) throw new Error('OCR extraction failed');

      const data = await response.json();
      setOcrResult(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to upload document');
    } finally {
      setIsUploading(false);
    }
  };

  const transferOcrToProcess = () => {
    if (!ocrResult) return;

    // Auto-generate an ID if one isn't present to satisfy DB constraints
    const generatedId = `INV-${Math.floor(Math.random() * 100000)}`;

    setInvoiceForm({
      ...invoiceForm,
      id: generatedId,
      vendor_name: ocrResult.vendor_name || ocrResult.vendor || '',
      amount: (ocrResult.amount !== undefined && ocrResult.amount !== null) ? String(ocrResult.amount) : '',
      description: ocrResult.description || 'Auto-extracted from PDF',
      po_number: ocrResult.po_number || '',
      po_amount: (ocrResult.po_amount !== undefined && ocrResult.po_amount !== null) ? String(ocrResult.po_amount) : ''
    });
    setMainTab('process');

    // Auto-scroll to top to ensure user sees the form populated
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-[#00d632] selection:text-black">
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-12">

        <KPITracker kpis={kpis} />
        <AgentSwarmVisualization />

        {/* Tabs */}
        <div className="flex justify-center mb-8 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {[
              { id: 'upload', label: 'Document OCR', icon: UploadCloud },
              { id: 'intake', label: 'Intake Form', icon: List },
              { id: 'process', label: 'Process Invoice', icon: Play },
              { id: 'history', label: 'Processing History', icon: History }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setMainTab(tab.id as 'upload' | 'intake' | 'process' | 'history')}
                  className={`whitespace-nowrap py-4 px-1 border-b-4 font-bold text-sm flex items-center transition-colors
                  ${mainTab === tab.id
                      ? `border-[#0f62fe] text-[#0f62fe]`
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                >
                  <Icon className={`w-5 h-5 mr-3 ${mainTab === tab.id ? 'text-[#0f62fe]' : 'text-gray-400'}`} />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content Area */}
        {mainTab === 'process' && (
          <ProcessInvoiceTab
            invoiceForm={invoiceForm}
            setInvoiceForm={setInvoiceForm}
            handleProcess={handleProcess}
            isProcessing={isProcessing}
            processResult={processResult}
            activeStageTab={activeStageTab}
            setActiveStageTab={setActiveStageTab}
            agentIcons={agentIcons}
            formatKey={formatKey}
            renderDataValue={renderDataValue}
          />
        )}

        {/* Placeholders for other tabs */}
        {mainTab === 'upload' && (
          <DocumentOCRTab
            isUploading={isUploading}
            ocrResult={ocrResult}
            error={error}
            formatKey={formatKey}
            renderDataValue={renderDataValue}
            transferOcrToProcess={transferOcrToProcess}
            handleFileUpload={handleFileUpload}
          />
        )}

        {mainTab === 'intake' && (
          <ManualIntakeTab
            intakeForm={intakeForm}
            setIntakeForm={setIntakeForm}
            handleIntakeSubmit={handleIntakeSubmit}
            isIntaking={isIntaking}
            intakeResult={intakeResult}
          />
        )}
        {mainTab === 'history' && (
          <HistoryTab
            isLoadingHistory={isLoadingHistory}
            historyData={historyData}
            setIsLoadingHistory={setIsLoadingHistory}
            setHistoryData={setHistoryData}
            apiBase={API_BASE}
          />
        )}
      </div>
    </div>
  );
}
