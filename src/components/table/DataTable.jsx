import TableHeader from './TableHeader'
import TableRow from './TableRow'

const DataTable = ({ rows, selectedRows, onSelectRow, onSelectAll, onEdit }) => {
  const isIndeterminate =
    selectedRows.length > 0 && selectedRows.length < rows.length

  return (
    <div className="w-full border border-grey-300 rounded-lg overflow-hidden">
      <TableHeader
        selectedRows={selectedRows}
        totalRows={rows.length}
        onSelectAll={onSelectAll}
        isIndeterminate={isIndeterminate}
      />
      {rows.map((row) => (
        <TableRow
          key={row.id}
          row={row}
          isSelected={selectedRows.includes(row.id)}
          onSelectRow={() => onSelectRow(row.id)}
          onEdit={() => onEdit(row)}
        />
      ))}
    </div>
  )
}

export default DataTable
