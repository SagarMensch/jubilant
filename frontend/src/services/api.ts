// API Service - centralized API calls
const API_BASE = import.meta.env.VITE_API_BASE_URL || '';

export const apiCall = async (
  endpoint: string,
  method: string = 'GET',
  data?: any,
  headers?: Record<string, string>
) => {
  const url = `${API_BASE}${endpoint}`;
  
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    
    const result = await response.json();
    return result;
  } catch (error) {
    console.error(`API Error [${method} ${url}]:`, error);
    throw error;
  }
};

// Example usage functions
export const fetchKPIs = () => apiCall('/api/kpis', 'GET');
export const fetchProcessData = () => apiCall('/api/process', 'GET');
export const uploadFile = (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  return fetch(`${API_BASE}/api/upload`, {
    method: 'POST',
    body: formData,
  }).then(res => res.json());
};
