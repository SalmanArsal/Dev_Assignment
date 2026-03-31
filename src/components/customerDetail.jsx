import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import FilterBar from "./filterBar";
import MonthlyRewards from "./monthlyRewards";
import TransactionTable from "./transactionTable";
import {
  computeRewards,
  filterByYearMonth,
  filterLastNMonths,
} from "../utils/rewardsCalculator";
import { DEFAULT_YEAR, FILTER_MODES, LAST_N_MONTHS } from "../constants";
import logger from "../logger";

const Panel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

const Name = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text);
  margin: 0;
`;

const Sub = styled.span`
  font-size: 0.85rem;
  color: var(--text-muted);
`;

const Section = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.25rem;
`;

const SectionTitle = styled.h3`
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--text-muted);
  margin: 0 0 1rem;
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid var(--border);
  margin: 1rem 0;
`;

const CustomerDetail = ({ customerName, customerId, transactions }) => {
  const [filterMode, setFilterMode] = useState(FILTER_MODES.LAST_3_MONTHS);
  const [year, setYear] = useState(DEFAULT_YEAR);
  const [month, setMonth] = useState(null);
  const [selectedMonthKey, setSelectedMonthKey] = useState(null);

  const filteredTransactions = useMemo(() => {
    let result;
    if (filterMode === FILTER_MODES.LAST_3_MONTHS) {
      result = filterLastNMonths(transactions, LAST_N_MONTHS);
    } else {
      result = filterByYearMonth(transactions, year, month);
    }
    logger.info(
      `Filtered ${result.length} transactions for customer ${customerId} (mode: ${filterMode})`
    );
    return result;
  }, [transactions, filterMode, year, month, customerId]);

  const { byMonth, total } = useMemo(
    () => computeRewards(filteredTransactions),
    [filteredTransactions]
  );

  const selectedMonthTxs = useMemo(() => {
    if (!selectedMonthKey || !byMonth[selectedMonthKey]) return [];
    return byMonth[selectedMonthKey].transactions;
  }, [selectedMonthKey, byMonth]);

  const handleFilterModeChange = (mode) => {
    setFilterMode(mode);
    setSelectedMonthKey(null);
  };

  const handleMonthSelect = (key) => {
    setSelectedMonthKey(key);
    logger.info(`Selected month: ${key}`);
  };

  return (
    <Panel>
      <Header>
        <Name>{customerName}</Name>
        <Sub>Customer ID: {customerId}</Sub>
      </Header>

      <Section>
        <SectionTitle>Filter Period</SectionTitle>
        <FilterBar
          filterMode={filterMode}
          year={year}
          month={month}
          onFilterModeChange={handleFilterModeChange}
          onYearChange={(y) => { setYear(y); setSelectedMonthKey(null); }}
          onMonthChange={(m) => { setMonth(m); setSelectedMonthKey(null); }}
        />
      </Section>

      <Section>
        <SectionTitle>Monthly Rewards — click a month for details</SectionTitle>
        <MonthlyRewards
          byMonth={byMonth}
          totalPoints={total}
          selectedMonthKey={selectedMonthKey}
          onSelectMonth={handleMonthSelect}
        />
      </Section>

      {selectedMonthKey && (
        <Section>
          <Divider />
          <TransactionTable
            transactions={selectedMonthTxs}
            monthKey={selectedMonthKey}
          />
        </Section>
      )}
    </Panel>
  );
};

CustomerDetail.propTypes = {
  customerName: PropTypes.string.isRequired,
  customerId: PropTypes.string.isRequired,
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      transactionId: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      date: PropTypes.string.isRequired,
    })
  ).isRequired,
};

export default CustomerDetail;
