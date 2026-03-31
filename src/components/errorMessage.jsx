import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";

const Box = styled.div`
  background: #fff1f0;
  border: 1px solid #ffccc7;
  border-radius: 8px;
  padding: 1.25rem 1.5rem;
  color: #cf1322;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.95rem;
`;

const ErrorMessage = ({ message }) => (
  <Box role="alert">
    <span>⚠️</span>
    <span>{message}</span>
  </Box>
);

ErrorMessage.propTypes = {
  message: PropTypes.string.isRequired,
};

export default ErrorMessage;
