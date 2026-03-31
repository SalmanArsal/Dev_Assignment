import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import { MONTHS, YEARS, FILTER_MODES } from "../constants";

const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
`;

const Select = styled.select`
  padding: 0.45rem 0.85rem;
  border: 1px solid var(--border);
  border-radius: 7px;
  font-size: 0.875rem;
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  outline: none;
  transition: border-color 0.15s;

  &:focus {
    border-color: var(--accent);
  }
`;

const ModeBtn = styled.button`
  padding: 0.45rem 1rem;
  border-radius: 7px;
  border: 1px solid ${({ $active }) => ($active ? "var(--accent)" : "var(--border)")};
  background: ${({ $active }) => ($active ? "var(--accent)" : "var(--surface)")};
  color: ${({ $active }) => ($active ? "#fff" : "var(--text)")};
  font-size: 0.875rem;
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  cursor: pointer;
  transition: all 0.15s;

  &:hover {
    border-color: var(--accent);
  }
`;

const Label = styled.span`
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`;

const FilterBar = ({ filterMode, year, month, onFilterModeChange, onYearChange, onMonthChange }) => {
  return (
    <Bar>
      <Label>View:</Label>

      <ModeBtn
        $active={filterMode === FILTER_MODES.LAST_3_MONTHS}
        onClick={() => onFilterModeChange(FILTER_MODES.LAST_3_MONTHS)}
      >
        Last 3 Months
      </ModeBtn>

      <ModeBtn
        $active={filterMode === FILTER_MODES.CUSTOM}
        onClick={() => onFilterModeChange(FILTER_MODES.CUSTOM)}
      >
        Custom
      </ModeBtn>

      {filterMode === FILTER_MODES.CUSTOM && (
        <>
          <Select value={year} onChange={(e) => onYearChange(Number(e.target.value))}>
            {YEARS.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </Select>

          <Select value={month ?? ""} onChange={(e) => onMonthChange(e.target.value ? Number(e.target.value) : null)}>
            <option value="">All Months</option>
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>{m.label}</option>
            ))}
          </Select>
        </>
      )}
    </Bar>
  );
};

FilterBar.propTypes = {
  filterMode: PropTypes.string.isRequired,
  year: PropTypes.number.isRequired,
  month: PropTypes.number,
  onFilterModeChange: PropTypes.func.isRequired,
  onYearChange: PropTypes.func.isRequired,
  onMonthChange: PropTypes.func.isRequired,
};

FilterBar.defaultProps = {
  month: null,
};

export default FilterBar;
