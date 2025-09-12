import { Modal, Box, Typography, IconButton, Button } from '@mui/material'
import { Close } from '@mui/icons-material'
import FormField from './FormField'

const EditModal = ({ open, onClose, row }) => {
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
  )
}

export default EditModal
