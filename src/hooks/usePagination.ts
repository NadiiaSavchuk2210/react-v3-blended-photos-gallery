import { useState } from "react";

export interface PaginationState {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  totalPages: number;
}

function usePagination(itemsPerPage = 15) {
  const [pagination, setPagination] = useState<PaginationState>({
    totalItems: 0,
    itemsPerPage,
    currentPage: 1,
    totalPages: 0,
  });

  const setTotalItems = (total: number) => {
    setPagination((prev) => ({
      ...prev,
      totalItems: total,
      totalPages: Math.ceil(total / prev.itemsPerPage),
    }));
  };

  const getPage = (page: number) => {
    setPagination((prev) => ({
      ...prev,
      currentPage: page,
    }));
  };

  const reset = () => {
    setPagination({
      totalItems: 0,
      itemsPerPage,
      currentPage: 1,
      totalPages: 0,
    });
  };

  return {
    pagination,
    setTotalItems,
    getPage,
    reset,
  };
}

export default usePagination;
