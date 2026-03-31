import logger from "../logger";
import { DATA_PATH } from "../constants";

/**
 * Simulates an asynchronous API call to fetch transactions.
 * Adds a small artificial delay to mimic network latency.
 * @returns {Promise<Array>} resolved transaction array
 */
export const fetchTransactions = async () => {
  logger.info("Fetching transactions from mock API...");
  try {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    const response = await fetch(DATA_PATH);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    logger.info(`Successfully fetched ${data.length} transactions.`);
    return data;
  } catch (error) {
    logger.error(`Failed to fetch transactions: ${error.message}`);
    throw error;
  }
};
