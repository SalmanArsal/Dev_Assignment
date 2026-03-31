import React, { useEffect } from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import Pagination from "./pagination";
import usePagination from "../hooks/usePagination";
import { MONTHS, TRANSACTIONS_PAGE_SIZE } from "../constants";

const Title = styled.h3`
  font-size: 0.9rem;
  color: var(--text-muted);
  font-weight: 600;
  margin: 0 0 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
`;

const Th = styled.th`
  text-align: left;
  padding: 0.6rem 0.9rem;
  background: var(--bg);
  border-bottom: 2px solid var(--border);
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

const Td = styled.td`
  padding: 0.65rem 0.9rem;
  border-bottom: 1px solid var(--border);
  color: var(--text);

  &:last-child td {
    border-bottom: none;
  }
`;

const PointsBadge = styled.span`
  font-weight: 700;
  color: ${({ $pts }) => ($pts > 0 ? "var(--accent)" : "var(--text-muted)")};
`;

const Empty = styled.p`
  color: var(--text-muted);
  padding: 1.5rem 0;
  text-align: center;
`;

const TransactionTable = ({ transactions, monthKey }) => {
  const { paginatedItems, currentPage, totalPages, goToPage, reset } =
    usePagination(transactions, TRANSACTIONS_PAGE_SIZE);

  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monthKey, transactions.length]);

  if (!transactions.length)
    return <Empty>No transactions for selected period.</Empty>;

  const getMonthLabel = (key) => {
    if (!key) return "";
    const [year, mon] = key.split("-");
    const monthName = MONTHS.find((m) => m.value === parseInt(mon))?.label || mon;
    return `${monthName} ${year}`;
  };

  return (
    <>
      {monthKey && <Title>Transactions — {getMonthLabel(monthKey)}</Title>}
      <Table>
        <thead>
          <tr>
            <Th>Transaction ID</Th>
            <Th>Date</Th>
            <Th>Amount ($)</Th>
            <Th>Points Earned</Th>
          </tr>
        </thead>
        <tbody>
          {paginatedItems.map((tx) => (
            <tr key={tx.transactionId}>
              <Td>{tx.transactionId}</Td>
              <Td>{new Date(tx.date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" })}</Td>
              <Td>${Number(tx.amount).toFixed(2)}</Td>
              <Td>
                <PointsBadge $pts={tx.points}>{tx.points} pts</PointsBadge>
              </Td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
      />
    </>
  );
};

TransactionTable.propTypes = {
  transactions: PropTypes.arrayOf(
    PropTypes.shape({
      transactionId: PropTypes.string.isRequired,
      date: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
      points: PropTypes.number.isRequired,
    })
  ).isRequired,
  monthKey: PropTypes.string,
};

TransactionTable.defaultProps = {
  monthKey: null,
};

export default TransactionTable;
