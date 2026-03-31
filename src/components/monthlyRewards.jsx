import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import { MONTHS } from "../constants";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 0.75rem;
`;

const Card = styled.div`
  border: 2px solid ${({ $selected }) => ($selected ? "var(--accent)" : "var(--border)")};
  border-radius: 10px;
  padding: 1rem;
  cursor: pointer;
  background: ${({ $selected }) => ($selected ? "var(--accent-light)" : "var(--surface)")};
  transition: all 0.15s;

  &:hover {
    border-color: var(--accent);
    background: var(--accent-light);
  }
`;

const MonthLabel = styled.div`
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  font-weight: 600;
`;

const Points = styled.div`
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--accent);
  line-height: 1.2;
`;

const TxCount = styled.div`
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: 0.25rem;
`;

const TotalBar = styled.div`
  margin-top: 1.25rem;
  padding: 1rem 1.25rem;
  background: var(--accent);
  color: #fff;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 600;
`;

const Empty = styled.p`
  color: var(--text-muted);
  padding: 1rem 0;
`;

const MonthlyRewards = ({ byMonth, totalPoints, selectedMonthKey, onSelectMonth }) => {
  const sortedMonths = Object.entries(byMonth).sort(([a], [b]) =>
    b.localeCompare(a)
  );

  if (!sortedMonths.length) return <Empty>No transactions for selected period.</Empty>;

  return (
    <>
      <Grid>
        {sortedMonths.map(([key, data]) => {
          const monthName = MONTHS.find((m) => m.value === data.month)?.label || data.month;
          return (
            <Card
              key={key}
              $selected={key === selectedMonthKey}
              onClick={() => onSelectMonth(key === selectedMonthKey ? null : key)}
            >
              <MonthLabel>{monthName} {data.year}</MonthLabel>
              <Points>{data.points}</Points>
              <TxCount>{data.transactions.length} transaction{data.transactions.length !== 1 ? "s" : ""}</TxCount>
            </Card>
          );
        })}
      </Grid>

      <TotalBar>
        <span>Total Reward Points</span>
        <span>{totalPoints} pts</span>
      </TotalBar>
    </>
  );
};

MonthlyRewards.propTypes = {
  byMonth: PropTypes.objectOf(
    PropTypes.shape({
      year: PropTypes.number.isRequired,
      month: PropTypes.number.isRequired,
      points: PropTypes.number.isRequired,
      transactions: PropTypes.array.isRequired,
    })
  ).isRequired,
  totalPoints: PropTypes.number.isRequired,
  selectedMonthKey: PropTypes.string,
  onSelectMonth: PropTypes.func.isRequired,
};

MonthlyRewards.defaultProps = {
  selectedMonthKey: null,
};

export default MonthlyRewards;
