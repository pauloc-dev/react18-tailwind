import { Pagination as MuiPagination, Select, MenuItem } from '@mui/material'

const Pagination = ({ totalRows, rowsPerPage, page, onPageChange, onRowsPerPageChange }) => {
  const totalPages = Math.ceil(totalRows / rowsPerPage)

  return (
    <div className="flex items-center justify-between mt-4">
      {/* Selector de filas por página */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Filas por página:</span>
        <Select
          value={rowsPerPage}
          onChange={(e) => onRowsPerPageChange(Number(e.target.value))}
          size="small"
        >
          {[5, 10, 20].map((size) => (
            <MenuItem key={size} value={size}>
              {size}
            </MenuItem>
          ))}
        </Select>
      </div>

      {/* Paginación */}
      <MuiPagination
        count={totalPages}
        page={page}
        onChange={(e, value) => onPageChange(value)}
        color="primary"
        shape="rounded"
      />
    </div>
  )
}

export default Pagination
