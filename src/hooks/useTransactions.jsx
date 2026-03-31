import { useState, useEffect } from "react";
import { fetchTransactions } from "../utils/apiService";
import logger from "../logger";

const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchTransactions();
        if (!cancelled) {
          setTransactions(data);
          logger.info("Transactions loaded into state.");
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unknown error occurred.");
          logger.error(`useTransactions error: ${err.message}`);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return { transactions, loading, error };
};

export default useTransactions;
