import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";

const Nav = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  justify-content: center;
  margin-top: 1rem;
  flex-wrap: wrap;
`;

const PageBtn = styled.button`
  min-width: 2.25rem;
  height: 2.25rem;
  padding: 0 0.5rem;
  border-radius: 6px;
  border: 1px solid ${({ $active }) => ($active ? "var(--accent)" : "var(--border)")};
  background: ${({ $active }) => ($active ? "var(--accent)" : "var(--surface)")};
  color: ${({ $active }) => ($active ? "#fff" : "var(--text)")};
  font-size: 0.875rem;
  cursor: pointer;
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  transition: all 0.15s;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  &:not(:disabled):hover {
    border-color: var(--accent);
    color: ${({ $active }) => ($active ? "#fff" : "var(--accent)")};
  }
`;

const Info = styled.span`
  font-size: 0.8rem;
  color: var(--text-muted);
`;

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <Nav aria-label="Pagination">
      <PageBtn
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ‹
      </PageBtn>

      {pages.map((p) => (
        <PageBtn
          key={p}
          $active={p === currentPage}
          onClick={() => onPageChange(p)}
        >
          {p}
        </PageBtn>
      ))}

      <PageBtn
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        ›
      </PageBtn>

      <Info>
        Page {currentPage} of {totalPages}
      </Info>
    </Nav>
  );
};

Pagination.propTypes = {
  currentPage: PropTypes.number.isRequired,
  totalPages: PropTypes.number.isRequired,
  onPageChange: PropTypes.func.isRequired,
};

export default Pagination;
