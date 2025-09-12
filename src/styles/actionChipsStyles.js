export const chipBase = {
  fontFamily: 'Nunito',
  fontWeight: 700,
  height: '48px',
  borderRadius: '24px',
  px: 2.5,
}

export const chipImportarLotes = {
  ...chipBase,
  backgroundColor: '#3CCEB8',
  color: '#101E37',
  cursor: 'pointer',
}

export const chipCargarIndividual = {
  ...chipBase,
  backgroundColor: '#3CCEB8',
  color: '#101E37',
  cursor: 'pointer',
}

export const chipGenerarLote = (isActive) => ({
  ...chipBase,
  backgroundColor: isActive ? '#3CCEB8' : '#CAF2EC',
  color: isActive ? '#101E37' : '#69788A',
  cursor: isActive ? 'pointer' : 'default',
})
