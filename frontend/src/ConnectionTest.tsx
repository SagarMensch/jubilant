import { useEffect, useState } from 'react';
import { Check, X, AlertCircle } from 'lucide-react';

export default function ConnectionTest() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const testConnection = async () => {
      const apiUrl = import.meta.env.VITE_API_BASE_URL || '';
      
      try {
        const response = await fetch(`${apiUrl}/health`, {
          method: 'GET',
          headers: { 'Content-Type': 'application/json' },
        });
        
        if (response.ok) {
          setStatus('success');
          setMessage(`✅ Connected to ${apiUrl}`);
        } else {
          setStatus('error');
          setMessage(`❌ Backend responded with status ${response.status}`);
        }
      } catch (error) {
        setStatus('error');
        setMessage(`❌ Cannot reach backend: ${error instanceof Error ? error.message : String(error)}`);
      }
    };

    testConnection();
  }, []);

  return (
    <div className="p-4 bg-gray-100 rounded-lg border border-gray-300">
      <div className="flex items-center gap-2 mb-2">
        {status === 'loading' && <AlertCircle className="w-5 h-5 text-amber-500" />}
        {status === 'success' && <Check className="w-5 h-5 text-emerald-600" />}
        {status === 'error' && <X className="w-5 h-5 text-rose-600" />}
        <span className="font-semibold">Backend Connection</span>
      </div>
      <p className="text-sm text-gray-700">{message}</p>
      <p className="text-xs text-gray-500 mt-2">API URL: {import.meta.env.VITE_API_BASE_URL || 'Not configured'}</p>
    </div>
  );
}
