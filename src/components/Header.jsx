import { Button, Typography } from '@mui/material'
import { Home, Person, PowerSettingsNew } from '@mui/icons-material'
import logoAgip from '../assets/LOGO_AGIP.png'
import logoBa from '../assets/LOGO_BA.png'

const Header = () => (
  <div>
    {/* Logos */}
    <div className="flex justify-between items-end mb-6">
      <img src={logoAgip} alt="AGIP" className="h-10" />
      <img src={logoBa} alt="Buenos Aires Ciudad" className="h-10" />
    </div>

    {/* Divider */}
    <div className="w-full h-0.5 bg-gray-200 mb-6"></div>

    {/* Navigation */}
    <div className="flex justify-between items-center mb-6">
      <div className="flex items-center gap-4">
        <Button variant="outlined" startIcon={<Home />}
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

    <div className="w-full h-0.5 bg-gray-200 mb-6"></div>
  </div>
)

export default Header
