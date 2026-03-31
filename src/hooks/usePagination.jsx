import { useState, useMemo } from "react";

const usePagination = (items, pageSize) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));

  const paginatedItems = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, currentPage, pageSize]);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Reset to page 1 when items change
  const reset = () => setCurrentPage(1);

  return { paginatedItems, currentPage, totalPages, goToPage, reset };
};

export default usePagination;
