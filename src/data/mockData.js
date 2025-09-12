const contribuyentesMockData = [
  { id: 1, cuit: '20-12345678-9', razonSocial: 'Empresa A', periodo: '2023-01', codigoActividad: '123', actividad: 'Comercio' },
  { id: 2, cuit: '23-87654321-0', razonSocial: 'Empresa B', periodo: '2023-02', codigoActividad: '456', actividad: 'Servicios' },
  { id: 3, cuit: '27-98765432-1', razonSocial: 'Empresa C', periodo: '2023-03', codigoActividad: '789', actividad: 'Industria' },
];

// generar automáticamente más registros
for (let i = 4; i <= 50; i++) {
  const prefix = i % 3 === 0 ? '27' : i % 2 === 0 ? '23' : '20';
  const cuit = `${prefix}-${Math.floor(10000000 + Math.random() * 89999999)}-${Math.floor(Math.random() * 9)}`;
  const razonSocial = `Empresa ${String.fromCharCode(64 + (i % 26 || 26))}${i}`;
  const periodo = `2023-${String(i % 12 + 1).padStart(2, '0')}`;
  const codigoActividad = `${Math.floor(100 + Math.random() * 899)}`;
  const actividades = [
    'Comercio', 'Servicios', 'Industria', 'Construcción', 'Agropecuario',
    'Transporte', 'Hotelería', 'Turismo', 'Educación', 'Salud',
    'Tecnología', 'Energía', 'Alimentación', 'Consultoría', 'Comercio Exterior'
  ];
  const actividad = actividades[i % actividades.length];

  contribuyentesMockData.push({
    id: i,
    cuit,
    razonSocial,
    periodo,
    codigoActividad,
    actividad,
  });
}

export default contribuyentesMockData;