import React, { useState, useMemo } from "react";
import styled, { createGlobalStyle } from "styled-components";
import useTransactions from "./hooks/useTransactions";
import CustomerList from "./components/customerList";
import CustomerDetail from "./components/customerDetail";
import LoadingSpinner from "./components/loadingSpinner";
import ErrorMessage from "./components/errorMessage";
import { computeRewards } from "./utils/rewardsCalculator";
import logger from "./logger";

const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f5f6fa;
    --surface: #ffffff;
    --border: #e2e6ef;
    --text: #1a1d2e;
    --text-muted: #7c84a0;
    --accent: #4361ee;
    --accent-light: #eef1fd;
    --radius: 12px;
    --shadow: 0 2px 16px rgba(67,97,238,0.07);
  }

  body {
    font-family: 'DM Sans', 'Segoe UI', sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.5;
  }

`;

const AppShell = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const TopBar = styled.header`
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: var(--shadow);
`;

const Logo = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: -0.02em;
`;

const Tagline = styled.span`
  font-size: 0.8rem;
  color: var(--text-muted);
`;

const Content = styled.main`
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 1.5rem;
  padding: 1.5rem 2rem;
  flex: 1;
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.section`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.25rem;
  overflow: hidden;
`;

const CardTitle = styled.h2`
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin-bottom: 1rem;
`;

const Placeholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 300px;
  color: var(--text-muted);
  gap: 0.5rem;
  text-align: center;
`;

const PlaceholderIcon = styled.div`
  font-size: 2.5rem;
  opacity: 0.4;
`;

function App() {
  const { transactions, loading, error } = useTransactions();
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  // Build unique customer list with total points (based on ALL transactions)
  const customers = useMemo(() => {
    if (!transactions.length) return [];

    const map = {};
    transactions.forEach((tx) => {
      if (!map[tx.customerId]) {
        map[tx.customerId] = {
          customerId: tx.customerId,
          customerName: tx.customerName,
          txns: [],
        };
      }
      map[tx.customerId].txns.push(tx);
    });

    return Object.values(map).map((c) => {
      const { total } = computeRewards(c.txns);
      return { customerId: c.customerId, customerName: c.customerName, totalPoints: total };
    }).sort((a, b) => a.customerName.localeCompare(b.customerName));
  }, [transactions]);

  const selectedCustomer = useMemo(
    () => customers.find((c) => c.customerId === selectedCustomerId) || null,
    [customers, selectedCustomerId]
  );

  const selectedTransactions = useMemo(
    () => transactions.filter((tx) => tx.customerId === selectedCustomerId),
    [transactions, selectedCustomerId]
  );

  const handleSelectCustomer = (id) => {
    setSelectedCustomerId(id);
    logger.info(`Customer selected: ${id}`);
  };

  return (
    <>
      <GlobalStyle />
      <AppShell>
        <TopBar>
          <Logo>⭐ RewardsTracker</Logo>
          <Tagline>Customer Loyalty Points Dashboard</Tagline>
        </TopBar>

        <Content>
          <Card>
            <CardTitle>Customers ({customers.length})</CardTitle>
            {loading && <LoadingSpinner message="Loading data..." />}
            {error && <ErrorMessage message={error} />}
            {!loading && !error && (
              <CustomerList
                customers={customers}
                selectedCustomerId={selectedCustomerId}
                onSelectCustomer={handleSelectCustomer}
              />
            )}
          </Card>

          <Card>
            {!selectedCustomer ? (
              <Placeholder>
                <PlaceholderIcon>👤</PlaceholderIcon>
                <strong>Select a customer</strong>
                <span style={{ fontSize: "0.85rem" }}>
                  Choose a customer from the list to view their reward points.
                </span>
              </Placeholder>
            ) : (
              <CustomerDetail
                key={selectedCustomer.customerId}
                customerName={selectedCustomer.customerName}
                customerId={selectedCustomer.customerId}
                transactions={selectedTransactions}
              />
            )}
          </Card>
        </Content>
      </AppShell>
    </>
  );
}

export default App;
