import { useState, useEffect } from 'react';

interface FetchResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export function useFakeStoreApi<T>(endpoint: string): FetchResult<T> {
  const [state, setState] = useState<FetchResult<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      setState(prev => ({ ...prev, loading: true, error: null }));
      
      try {
        const response = await fetch(`https://fakestoreapi.com${endpoint}`);
        if (!response.ok) throw new Error(`API Error: ${response.statusText}`);
        
        const result = await response.json() as T;
        
        setState({ data: result, loading: false, error: null });
      } catch (error) {
        setState({ 
          data: null, 
          loading: false, 
          error: error instanceof Error ? error.message : 'An error occurred' 
        });
      }
    };

    fetchData();
  }, [endpoint]);

  return state;
}