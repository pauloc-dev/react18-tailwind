import {
  Table, TableHead, TableBody, TableRow, TableCell, Checkbox, IconButton
} from '@mui/material'
import { Visibility, Edit, Delete } from '@mui/icons-material'

const GenericTable = ({ columns, rows, selectedRows, onSelectRow, onSelectAll, onEdit }) => {
  const allSelected = rows.length > 0 && selectedRows.length === rows.length
  const indeterminate = selectedRows.length > 0 && selectedRows.length < rows.length

  return (
    <Table>
      {/* Encabezado */}
      <TableHead>
        <TableRow>
          <TableCell padding="checkbox">
            <Checkbox
              indeterminate={indeterminate}
              checked={allSelected}
              onChange={onSelectAll}
            />
          </TableCell>
          {columns.map((col) => (
            <TableCell key={col.field}>
              {col.headerName}
            </TableCell>
          ))}
          <TableCell align="center" colSpan={3}>Acciones</TableCell>
        </TableRow>
      </TableHead>

      {/* Filas */}
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.id} hover>
            <TableCell padding="checkbox">
              <Checkbox
                checked={selectedRows.includes(row.id)}
                onChange={() => onSelectRow(row.id)}
              />
            </TableCell>
            {columns.map((col) => (
              <TableCell key={col.field}>
                {row[col.field]}
              </TableCell>
            ))}

            {/* Acciones */}
            <TableCell align="center">
              <IconButton size="small"><Visibility /></IconButton>
            </TableCell>
            <TableCell align="center">
              <IconButton size="small" onClick={() => onEdit(row)}><Edit /></IconButton>
            </TableCell>
            <TableCell align="center">
              <IconButton size="small"><Delete /></IconButton>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export default GenericTable
