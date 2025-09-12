import { TextField, IconButton, Button } from '@mui/material'
import { Search, Clear } from '@mui/icons-material'

const SearchBar = ({ value, onChange }) => (
  <div className="flex items-center gap-4 mb-6 ">
    {/* Input */}
    <div className="relative">
      <TextField
        placeholder={value ? 'Input Text' : 'Buscar por CUIT o Razón Social'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        InputProps={{
          startAdornment: <Search sx={{ color: '#505E70', mr: 1 }} />,
          endAdornment: value && (
            <IconButton onClick={() => onChange('')} size="small">
              <Clear sx={{ color: '#505E70' }} />
            </IconButton>
          ),
        }}
        sx={{
          width: '359px',
          '& .MuiOutlinedInput-root': {
            borderRadius: '8px',
            fontFamily: 'Open Sans',
          },
        }}
      />
    </div>

    {/* Botón Buscar */}
    <Button
      variant="contained"
      sx={{
        backgroundColor: value ? '#505E70' : '#D1D8E0',
        color: value ? '#FFF' : '#5C6A7A',
        fontFamily: 'Nunito',
        fontWeight: 700,
        textTransform: 'none',
        borderRadius: '8px',
        height: '48px',
        px: 3,
        '&:hover': {
          backgroundColor: value ? '#505E70' : '#D1D8E0',
        },
      }}
      disabled={!value}
      onClick={() => console.log('Buscar:', value)}
    >
      Buscar
    </Button>
  </div>
)

export default SearchBar
