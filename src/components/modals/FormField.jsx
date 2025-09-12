import { Typography, TextField } from '@mui/material'
import { CalendarToday, KeyboardArrowDown } from '@mui/icons-material'

const FormField = ({ 
  label, 
  disabled = false, 
  dropdown = false, 
  calendar = false, 
  required = false, 
  fullWidth = false,
  placeholder = false 
}) => {
  const inputValue = placeholder ? "Input Text" : "Input Text";
  const placeholderText = placeholder && calendar 
    ? "Seleccionar DD/MM/AAAA" 
    : placeholder 
      ? "Input Text" 
      : inputValue;

  const textColor = disabled ? '#8A97A8' : placeholder ? '#8A97A8' : '#101E37';

  return (
    <div className={fullWidth ? "col-span-full" : ""}>
      <div className="flex items-center gap-2 mb-2">
        <Typography 
          className="font-nunito font-bold"
          sx={{ 
            fontSize: '16px',
            color: disabled ? '#8A97A8' : '#101E37',
            lineHeight: '20px'
          }}
        >
          {label}
        </Typography>
        {required && (
          <Typography sx={{ color: '#C33', fontSize: '16px', fontWeight: 700 }}>
            *
          </Typography>
        )}
      </div>
      <div className="relative">
        <TextField
          fullWidth
          value={placeholderText}
          disabled={disabled}
          InputProps={{
            startAdornment: calendar && (
              <CalendarToday sx={{ color: '#505E70', mr: 1 }} />
            ),
            endAdornment: dropdown && (
              <KeyboardArrowDown sx={{ color: '#505E70' }} />
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '8px',
              height: '48px',
              borderColor: disabled ? '#8A97A8' : '#505E70',
              fontFamily: 'Open Sans',
              '& input': {
                color: textColor,
                fontFamily: 'Open Sans',
                fontSize: '16px',
              },
              '&.Mui-disabled': {
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#8A97A8',
                },
              },
            },
          }}
        />
      </div>
    </div>
  )
}

export default FormField
