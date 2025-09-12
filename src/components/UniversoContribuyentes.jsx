import React, { useState } from 'react';
import {
  Button,
  TextField,
  Checkbox,
  IconButton,
  Modal,
  Box,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
} from '@mui/material';
import {
  Search,
  Home,
  Person,
  PowerSettingsNew,
  Visibility,
  Edit,
  Delete,
  Close,
  CalendarToday,
  KeyboardArrowDown,
  Clear,
} from '@mui/icons-material';

const UniversoContribuyentes = () => {
  const [searchValue, setSearchValue] = useState('');
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  // Sample data
  const tableData = [
    { id: 1, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
    { id: 2, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
    { id: 3, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
    { id: 4, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
    { id: 5, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
    { id: 6, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
    { id: 7, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
    { id: 8, cuit: '000', razonSocial: 'Input Text', periodo: 'DD/MM/AAAA', codigoActividad: '000', actividad: 'Input Text' },
  ];

  const handleSelectAll = (event) => {
    if (event.target.checked) {
      setSelectedRows(tableData.slice(0, 3).map(row => row.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleSelectRow = (rowId) => {
    setSelectedRows(prev => 
      prev.includes(rowId) 
        ? prev.filter(id => id !== rowId)
        : [...prev, rowId]
    );
  };

  const isSelected = (rowId) => selectedRows.includes(rowId);
  const isIndeterminate = selectedRows.length > 0 && selectedRows.length < 3;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="px-32 py-10">
        {/* Logos */}
        <div className="flex justify-between items-end mb-6">
          <div className="flex items-center">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/8188698c25809e4a1b0795139d63b33bc9ca18f1?width=784" 
              alt="AGIP Logo" 
              className="h-10"
            />
          </div>
          <img 
            src="https://api.builder.io/api/v1/image/assets/TEMP/1a9b2bd7cb687e55e19cb34a20daf79d2f2f2bd7?width=466" 
            alt="Buenos Aires Ciudad Logo" 
            className="h-10"
          />
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-6"></div>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <Button
              variant="outlined"
              startIcon={<Home />}
              sx={{
                borderColor: '#505E70',
                color: '#505E70',
                fontFamily: 'Nunito',
                fontWeight: 700,
                textTransform: 'none',
                borderRadius: '8px',
                height: '40px',
              }}
            >
              Inicio
            </Button>
            <Typography 
              className="font-nunito font-bold text-grey-800"
              sx={{ fontSize: '16px', color: '#505E70' }}
            >
              Sistema SIGMA
            </Typography>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outlined"
              startIcon={<Person />}
              sx={{
                borderColor: '#505E70',
                color: '#505E70',
                fontFamily: 'Nunito',
                fontWeight: 700,
                textTransform: 'none',
                borderRadius: '8px',
                height: '40px',
              }}
            >
              Nombre Usuario
            </Button>
            <Button
              variant="outlined"
              startIcon={<PowerSettingsNew />}
              sx={{
                borderColor: '#505E70',
                color: '#505E70',
                fontFamily: 'Nunito',
                fontWeight: 700,
                textTransform: 'none',
                borderRadius: '8px',
                height: '40px',
              }}
            >
              Cerrar Sesión
            </Button>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-6"></div>

        {/* Title */}
        <Typography 
          variant="h3"
          className="font-nunito font-bold text-dark-blue-text mb-6"
          sx={{ fontSize: '36px', lineHeight: '44px' }}
        >
          Universo Contribuyentes
        </Typography>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-6"></div>

        {/* Search */}
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <TextField
              placeholder={searchValue ? "Input Text" : "Buscar"}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              InputProps={{
                startAdornment: <Search sx={{ color: '#505E70', mr: 1 }} />,
                endAdornment: searchValue && (
                  <IconButton onClick={() => setSearchValue('')} size="small">
                    <Clear sx={{ color: '#505E70' }} />
                  </IconButton>
                ),
              }}
              sx={{
                width: '359px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '8px',
                  borderColor: '#505E70',
                  fontFamily: 'Open Sans',
                },
              }}
            />
          </div>
          <Button
            variant="contained"
            sx={{
              backgroundColor: searchValue ? '#505E70' : '#D1D8E0',
              color: searchValue ? '#FFF' : '#5C6A7A',
              fontFamily: 'Nunito',
              fontWeight: 700,
              textTransform: 'none',
              borderRadius: '8px',
              height: '48px',
              px: 3,
              '&:hover': {
                backgroundColor: searchValue ? '#505E70' : '#D1D8E0',
              },
            }}
            disabled={!searchValue}
          >
            Buscar
          </Button>
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-6"></div>

        {/* Action Chips */}
        <div className="flex items-center gap-4 mb-6">
          <Chip
            label="Importar Lote"
            sx={{
              backgroundColor: '#3CCEB8',
              color: '#101E37',
              fontFamily: 'Nunito',
              fontWeight: 700,
              height: '48px',
              borderRadius: '24px',
              px: 2.5,
            }}
          />
          <Chip
            label="Carga Individual"
            onClick={() => setAddModalOpen(true)}
            sx={{
              backgroundColor: '#3CCEB8',
              color: '#101E37',
              fontFamily: 'Nunito',
              fontWeight: 700,
              height: '48px',
              borderRadius: '24px',
              px: 2.5,
              cursor: 'pointer',
            }}
          />
          <Chip
            label="Generar Lote"
            sx={{
              backgroundColor: selectedRows.length > 0 ? '#3CCEB8' : '#CAF2EC',
              color: selectedRows.length > 0 ? '#101E37' : '#69788A',
              fontFamily: 'Nunito',
              fontWeight: 700,
              height: '48px',
              borderRadius: '24px',
              px: 2.5,
              cursor: selectedRows.length > 0 ? 'pointer' : 'default',
            }}
          />
        </div>

        {/* Table */}
        <div className="w-full">
          <div className="border border-grey-300 rounded-lg overflow-hidden">
            {/* Table Header */}
            <div className="flex bg-white border-b border-grey-300">
              <div className="w-12 flex items-center justify-center py-3 border-r border-grey-300">
                <Checkbox
                  checked={selectedRows.length === 3}
                  indeterminate={isIndeterminate}
                  onChange={handleSelectAll}
                  sx={{
                    color: '#69788A',
                    '&.Mui-checked': { color: '#69788A' },
                    '&.MuiCheckbox-indeterminateIcon': { color: '#69788A' },
                  }}
                />
              </div>
              <div className="flex-1 py-3 px-4 border-r border-grey-300">
                <Typography className="font-open-sans font-bold text-dark-blue-text">
                  CUIT
                </Typography>
              </div>
              <div className="flex-1 py-3 px-4 border-r border-grey-300 flex items-center gap-2">
                <Typography className="font-open-sans font-bold text-dark-blue-text">
                  Razón Social
                </Typography>
                <KeyboardArrowDown sx={{ color: '#101E37' }} />
              </div>
              <div className="flex-1 py-3 px-4 border-r border-grey-300">
                <Typography className="font-open-sans font-bold text-dark-blue-text">
                  Período
                </Typography>
              </div>
              <div className="flex-1 py-3 px-4 border-r border-grey-300">
                <Typography className="font-open-sans font-bold text-dark-blue-text">
                  Código Actividad
                </Typography>
              </div>
              <div className="flex-1 py-3 px-4 border-r border-grey-300">
                <Typography className="font-open-sans font-bold text-dark-blue-text">
                  Actividad
                </Typography>
              </div>
              <div className="w-12"></div>
              <div className="w-12"></div>
              <div className="w-12"></div>
            </div>

            {/* Table Rows */}
            {tableData.map((row, index) => {
              const isRowSelected = isSelected(row.id);
              const isFirstThree = index < 3;
              const bgColor = isRowSelected ? 'bg-grey-50' : 'bg-white';
              
              return (
                <div key={row.id} className={`flex ${bgColor} border-b border-grey-300 last:border-b-0`}>
                  <div className="w-12 flex items-center justify-center py-3 border-r border-grey-300">
                    <Checkbox
                      checked={isRowSelected}
                      onChange={() => handleSelectRow(row.id)}
                      sx={{
                        color: '#69788A',
                        '&.Mui-checked': { color: '#69788A' },
                      }}
                    />
                  </div>
                  <div className="flex-1 py-3 px-4 border-r border-grey-300">
                    <Typography className="font-open-sans text-dark-blue-text">
                      {row.cuit}
                    </Typography>
                  </div>
                  <div className="flex-1 py-3 px-4 border-r border-grey-300">
                    <Typography className="font-open-sans text-dark-blue-text">
                      {row.razonSocial}
                    </Typography>
                  </div>
                  <div className="flex-1 py-3 px-4 border-r border-grey-300">
                    <Typography className="font-open-sans text-dark-blue-text">
                      {row.periodo}
                    </Typography>
                  </div>
                  <div className="flex-1 py-3 px-4 border-r border-grey-300">
                    <Typography className="font-open-sans text-dark-blue-text">
                      {row.codigoActividad}
                    </Typography>
                  </div>
                  <div className="flex-1 py-3 px-4 border-r border-grey-300">
                    <Typography className="font-open-sans text-dark-blue-text">
                      {row.actividad}
                    </Typography>
                  </div>
                  <div className="w-12 flex items-center justify-center py-2 border-r border-grey-300">
                    {isFirstThree && (
                      <IconButton size="small">
                        <Visibility sx={{ color: '#69788A' }} />
                      </IconButton>
                    )}
                  </div>
                  <div className="w-12 flex items-center justify-center py-2 border-r border-grey-300">
                    {isFirstThree && (
                      <IconButton size="small" onClick={() => setEditModalOpen(true)}>
                        <Edit sx={{ color: '#69788A' }} />
                      </IconButton>
                    )}
                  </div>
                  <div className="w-12 flex items-center justify-center py-2">
                    {isFirstThree && (
                      <IconButton size="small">
                        <Delete sx={{ color: '#69788A' }} />
                      </IconButton>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Scroll bar */}
          <div className="w-full h-4 bg-grey-100 rounded-full mt-4 relative">
            <div className="w-32 h-4 bg-grey-300 rounded-full"></div>
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-between items-center mt-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 border border-grey-300 rounded-lg px-4 py-3">
              <Typography className="font-open-sans text-dark-blue-text">
                Filas:
              </Typography>
              <div className="flex items-center gap-1">
                <Typography className="font-open-sans text-black">08</Typography>
                <KeyboardArrowDown sx={{ color: '#101E37' }} />
              </div>
            </div>
            <Typography className="font-open-sans text-dark-blue-text">
              1-8 de 100 resultados
            </Typography>
          </div>
          <div className="flex items-center">
            {[1, 2, 3, 4, 5].map((page, index) => (
              <Button
                key={page}
                variant={index === 0 ? "contained" : "outlined"}
                sx={{
                  backgroundColor: index === 0 ? '#B8C1CC' : 'white',
                  borderColor: '#B8C1CC',
                  color: '#101E37',
                  fontFamily: 'Open Sans',
                  minWidth: '51px',
                  height: '48px',
                  borderRadius: index === 0 ? '8px 0 0 8px' : index === 4 ? '0 8px 8px 0' : '0',
                  borderRight: index === 4 ? '1px solid #B8C1CC' : 'none',
                }}
              >
                {page.toString().padStart(2, '0')}
              </Button>
            ))}
            <Button
              variant="outlined"
              sx={{
                borderColor: '#B8C1CC',
                color: '#101E37',
                fontFamily: 'Open Sans',
                height: '48px',
                borderRadius: '0 8px 8px 0',
                px: 2,
              }}
            >
              Siguiente
            </Button>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mt-6"></div>
      </div>

      {/* Edit Modal */}
      <EditModal open={editModalOpen} onClose={() => setEditModalOpen(false)} />
      
      {/* Add Modal */}
      <AddModal open={addModalOpen} onClose={() => setAddModalOpen(false)} />
    </div>
  );
};

// Edit Modal Component
const EditModal = ({ open, onClose }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '1190px',
        maxHeight: '90vh',
        bgcolor: 'white',
        borderRadius: '8px',
        p: '42px 40px',
        overflow: 'auto',
      }}>
        {/* Modal Header */}
        <div className="flex justify-between items-center mb-6">
          <Typography 
            variant="h4" 
            className="font-nunito font-bold text-black"
            sx={{ fontSize: '24px', lineHeight: '32px' }}
          >
            Editar Contribuyente
          </Typography>
          <IconButton onClick={onClose}>
            <Close sx={{ color: '#101E37' }} />
          </IconButton>
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-10"></div>

        {/* Section: Datos del Contribuyente */}
        <Typography 
          variant="h6" 
          className="font-nunito font-bold text-black mb-10"
          sx={{ fontSize: '20px' }}
        >
          Datos del Contribuyente
        </Typography>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="CUIT" disabled />
          <FormField label="Razón Social" disabled />
          <FormField label="Código Actividad" dropdown />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <FormField label="Actividad" dropdown />
          <FormField label="Categoría" dropdown required />
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-10"></div>

        {/* Section: Datos de la Inconsistencia */}
        <Typography 
          variant="h6" 
          className="font-nunito font-bold text-black mb-10"
          sx={{ fontSize: '20px' }}
        >
          Datos de la Inconsistencia
        </Typography>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Período" calendar required />
          <FormField label="Diferencia Fiscal Estimada" />
          <FormField label="Base Imponible" disabled />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Alícuota Declarada" disabled />
          <FormField label="Importe Declarado" disabled />
          <FormField label="Alícuota Leg." />
        </div>

        <div className="grid grid-cols-1 gap-4 mb-10">
          <FormField label="Importe Determinado" />
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-10"></div>

        {/* Section: Información General */}
        <Typography 
          variant="h6" 
          className="font-nunito font-bold text-black mb-10"
          sx={{ fontSize: '20px' }}
        >
          Información General
        </Typography>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Tributo" dropdown required />
          <FormField label="Campaña" dropdown required />
          <FormField label="Línea de Investigación" dropdown required />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Motivo" dropdown required />
          <FormField label="Origen" dropdown required />
          <FormField label="ISIB Anual" disabled />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="DDJJs ISIB" />
          <FormField label="PNG Anual" disabled />
          <FormField label="DDJJs IVA" disabled />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Transacción" disabled />
          <FormField label="Tipo de Contribuyente" disabled />
          <FormField label="Fecha de Proceso" calendar />
        </div>

        <div className="grid grid-cols-1 gap-4 mb-10">
          <FormField label="Observación" fullWidth />
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-6"></div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              borderColor: '#505E70',
              color: '#505E70',
              fontFamily: 'Nunito',
              fontWeight: 700,
              textTransform: 'none',
              borderRadius: '8px',
              height: '48px',
              px: 3,
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            disabled
            sx={{
              backgroundColor: '#CAF2EC',
              color: '#69788A',
              fontFamily: 'Nunito',
              fontWeight: 700,
              textTransform: 'none',
              borderRadius: '8px',
              height: '48px',
              px: 3,
            }}
          >
            Guardar cambios
          </Button>
        </div>
      </Box>
    </Modal>
  );
};

// Add Modal Component  
const AddModal = ({ open, onClose }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '1190px',
        maxHeight: '90vh',
        bgcolor: 'white',
        borderRadius: '8px',
        p: '42px 40px',
        overflow: 'auto',
      }}>
        {/* Modal Header */}
        <div className="flex justify-between items-center mb-6">
          <Typography 
            variant="h4" 
            className="font-nunito font-bold text-black"
            sx={{ fontSize: '24px', lineHeight: '32px' }}
          >
            Alta Contribuyente
          </Typography>
          <IconButton onClick={onClose}>
            <Close sx={{ color: '#101E37' }} />
          </IconButton>
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-10"></div>

        {/* Section: Datos del Contribuyente */}
        <Typography 
          variant="h6" 
          className="font-nunito font-bold text-black mb-10"
          sx={{ fontSize: '20px' }}
        >
          Datos del Contribuyente
        </Typography>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="CUIT" disabled />
          <FormField label="Razón Social" disabled />
          <FormField label="Código Actividad" dropdown placeholder />
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
          <FormField label="Actividad" dropdown placeholder />
          <FormField label="Categoría" dropdown required placeholder />
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-10"></div>

        {/* Section: Datos de la Inconsistencia */}
        <Typography 
          variant="h6" 
          className="font-nunito font-bold text-black mb-10"
          sx={{ fontSize: '20px' }}
        >
          Datos de la Inconsistencia
        </Typography>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Período" calendar required placeholder="Seleccionar DD/MM/AAAA" />
          <FormField label="Diferencia Fiscal Estimada" placeholder />
          <FormField label="Base Imponible" disabled />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Alícuota Declarada" disabled />
          <FormField label="Importe Declarado" disabled />
          <FormField label="Alícuota Leg." placeholder />
        </div>

        <div className="grid grid-cols-1 gap-4 mb-10">
          <FormField label="Importe Determinado" placeholder />
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-10"></div>

        {/* Section: Información General */}
        <Typography 
          variant="h6" 
          className="font-nunito font-bold text-black mb-10"
          sx={{ fontSize: '20px' }}
        >
          Información General
        </Typography>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Tributo" dropdown required placeholder />
          <FormField label="Campaña" dropdown required placeholder />
          <FormField label="Línea de Investigación" dropdown required placeholder />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Motivo" dropdown required placeholder />
          <FormField label="Origen" dropdown required placeholder />
          <FormField label="ISIB Anual" disabled />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="DDJJs ISIB" placeholder />
          <FormField label="PNG Anual" disabled />
          <FormField label="DDJJs IVA" disabled />
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="Transacción" disabled />
          <FormField label="Tipo de Contribuyente" disabled />
          <FormField label="Fecha de Proceso" calendar placeholder="Seleccionar DD/MM/AAAA" />
        </div>

        <div className="grid grid-cols-1 gap-4 mb-10">
          <FormField label="Observación" fullWidth placeholder />
        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-grey-100 mb-6"></div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            variant="outlined"
            onClick={onClose}
            sx={{
              borderColor: '#505E70',
              color: '#505E70',
              fontFamily: 'Nunito',
              fontWeight: 700,
              textTransform: 'none',
              borderRadius: '8px',
              height: '48px',
              px: 3,
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            disabled
            sx={{
              backgroundColor: '#CAF2EC',
              color: '#69788A',
              fontFamily: 'Nunito',
              fontWeight: 700,
              textTransform: 'none',
              borderRadius: '8px',
              height: '48px',
              px: 3,
            }}
          >
            Guardar cambios
          </Button>
        </div>
      </Box>
    </Modal>
  );
};

// Form Field Component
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
  const placeholderText = placeholder && calendar ? "Seleccionar DD/MM/AAAA" : placeholder ? "Input Text" : inputValue;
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
  );
};

export default UniversoContribuyentes;
