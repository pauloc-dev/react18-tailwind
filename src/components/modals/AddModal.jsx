import { Modal, Box, Typography, IconButton, Button } from '@mui/material'
import { Close } from '@mui/icons-material'
import FormField from './FormField'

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

        <div className="w-full h-0.5 bg-grey-100 mb-10"></div>

        {/* Section: Datos del Contribuyente */}
        <Typography variant="h6" className="font-nunito font-bold text-black mb-10" sx={{ fontSize: '20px' }}>
          Datos del Contribuyente
        </Typography>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <FormField label="CUIT" disabled />
          <FormField label="Razón Social" disabled />
          <FormField label="Código Actividad" dropdown placeholder />
        </div>

        {/* ... resto de secciones igual que tu snippet ... */}

        <div className="flex justify-end gap-4">
          <Button variant="outlined" onClick={onClose}>Cancelar</Button>
          <Button variant="contained" disabled>Guardar cambios</Button>
        </div>
      </Box>
    </Modal>
  )
}

export default AddModal
