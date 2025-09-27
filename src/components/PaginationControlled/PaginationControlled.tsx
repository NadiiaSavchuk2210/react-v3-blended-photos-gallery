import Pagination from "@mui/material/Pagination";
import Box from "@mui/material/Box";
import type { PaginationState } from "../../hooks/usePagination";

interface PaginationControlledProps {
    pagination: PaginationState;
    onPageChange: (page: number) => void;
}

export default function PaginationControlled({
    pagination,
    onPageChange,
}: PaginationControlledProps) {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Pagination
                count={pagination.totalPages}
                page={pagination.currentPage}
                onChange={(_, page) => onPageChange(page)}
                variant="outlined"
                color="secondary"
            />
        </Box>
    );
}
