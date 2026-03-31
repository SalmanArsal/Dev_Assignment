import React, { useEffect } from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import Pagination from "./pagination";
import usePagination from "../hooks/usePagination";
import { CUSTOMERS_PAGE_SIZE } from "../constants";

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 0.9rem;
`;

const Th = styled.th`
  text-align: left;
  padding: 0.65rem 1rem;
  background: var(--bg);
  border-bottom: 2px solid var(--border);
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

const Td = styled.td`
  padding: 0.7rem 1rem;
  border-bottom: 1px solid var(--border);
  color: var(--text);
`;

const Tr = styled.tr`
  cursor: pointer;
  background: ${({ $selected }) => ($selected ? "var(--accent-light)" : "transparent")};
  transition: background 0.12s;

  &:hover {
    background: var(--accent-light);
  }

  &:last-child td {
    border-bottom: none;
  }
`;

const Badge = styled.span`
  background: var(--accent);
  color: #fff;
  border-radius: 999px;
  padding: 0.15rem 0.6rem;
  font-size: 0.78rem;
  font-weight: 600;
`;

const Empty = styled.p`
  text-align: center;
  color: var(--text-muted);
  padding: 2rem;
`;

const CustomerList = ({ customers, selectedCustomerId, onSelectCustomer }) => {
  const { paginatedItems, currentPage, totalPages, goToPage, reset } =
    usePagination(customers, CUSTOMERS_PAGE_SIZE);

  // Reset page when customer list changes
  useEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customers.length]);

  if (!customers.length) return <Empty>No customers found.</Empty>;

  return (
    <>
      <Table>
        <thead>
          <tr>
            <Th>Customer</Th>
            <Th>ID</Th>
            <Th>Total Points</Th>
          </tr>
        </thead>
        <tbody>
          {paginatedItems.map((c) => (
            <Tr
              key={c.customerId}
              $selected={c.customerId === selectedCustomerId}
              onClick={() => onSelectCustomer(c.customerId)}
            >
              <Td>{c.customerName}</Td>
              <Td>{c.customerId}</Td>
              <Td>
                <Badge>{c.totalPoints} pts</Badge>
              </Td>
            </Tr>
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

CustomerList.propTypes = {
  customers: PropTypes.arrayOf(
    PropTypes.shape({
      customerId: PropTypes.string.isRequired,
      customerName: PropTypes.string.isRequired,
      totalPoints: PropTypes.number.isRequired,
    })
  ).isRequired,
  selectedCustomerId: PropTypes.string,
  onSelectCustomer: PropTypes.func.isRequired,
};

CustomerList.defaultProps = {
  selectedCustomerId: null,
};

export default CustomerList;
