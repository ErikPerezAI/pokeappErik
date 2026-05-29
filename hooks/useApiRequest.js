import { useCallback, useState } from "react";

export function useApiRequest() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (requestFn) => {
    setLoading(true);
    setError(null);

    try {
      const response = await requestFn();
      setData(response);
      return response;
    } catch (exception) {
      setError(exception?.message ?? "Error en la solicitud");
      throw exception;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    setData,
  };
}
