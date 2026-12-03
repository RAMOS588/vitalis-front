export const MODULOS_CONFIG = {
  pacientes: {
    titulo: 'Admisión y Atención al Paciente',
    singular: 'Paciente',
    campos: [
      { name: 'dni', label: 'DNI / Documento', type: 'text', required: true },
      { name: 'nombre', label: 'Nombre completo del paciente', type: 'text', required: true },
      { name: 'telefono', label: 'Teléfono de contacto', type: 'text', required: true },
      { name: 'seguro', label: 'Seguro / Cobertura', type: 'select', options: ['Particular', 'Rimac Seguros', 'Pacífico Salud', 'Mapfre', 'EsSalud'] },
      { name: 'estado_atencion', label: 'Estado en admisión', type: 'select', options: ['En espera', 'En triaje', 'En consulta', 'Alta médica'] }
    ],
    columnas: [
      { key: 'id', label: 'ID' },
      { key: 'dni', label: 'DNI' },
      { key: 'nombre', label: 'PACIENTE' },
      { key: 'telefono', label: 'TELÉFONO' },
      { key: 'seguro', label: 'SEGURO' },
      { key: 'estado_atencion', label: 'ESTADO' }
    ]
  },
  citas: {
    titulo: 'Gestión de Citas y Agendas',
    singular: 'Cita Médica',
    campos: [
      { name: 'paciente_nombre', label: 'Nombre del paciente', type: 'text', required: true },
      { name: 'especialidad', label: 'Especialidad', type: 'select', options: ['Medicina General', 'Cardiología', 'Pediatría', 'Ginecología', 'Traumatología', 'Dermatología'] },
      { name: 'medico', label: 'Médico asignado', type: 'text', required: true },
      { name: 'fecha', label: 'Fecha de cita', type: 'date', required: true },
      { name: 'hora', label: 'Hora', type: 'time', required: true },
      { name: 'estado', label: 'Estado de cita', type: 'select', options: ['Programada', 'Confirmada', 'Atendida', 'Cancelada'] }
    ],
    columnas: [
      { key: 'id', label: 'ID' },
      { key: 'paciente_nombre', label: 'PACIENTE' },
      { key: 'especialidad', label: 'ESPECIALIDAD' },
      { key: 'medico', label: 'MÉDICO' },
      { key: 'fecha', label: 'FECHA' },
      { key: 'hora', label: 'HORA' },
      { key: 'estado', label: 'ESTADO' }
    ]
  },
  historias: {
    titulo: 'Historias Clínicas y Documentación',
    singular: 'Historia Clínica',
    campos: [
      { name: 'paciente_nombre', label: 'Paciente', type: 'text', required: true },
      { name: 'diagnostico', label: 'Diagnóstico médico', type: 'text', required: true },
      { name: 'tratamiento', label: 'Tratamiento e indicaciones', type: 'text', required: true },
      { name: 'medico', label: 'Médico tratante', type: 'text', required: true },
      { name: 'fecha', label: 'Fecha de atención', type: 'date', required: true }
    ],
    columnas: [
      { key: 'id', label: 'ID' },
      { key: 'paciente_nombre', label: 'PACIENTE' },
      { key: 'diagnostico', label: 'DIAGNÓSTICO' },
      { key: 'tratamiento', label: 'TRATAMIENTO' },
      { key: 'medico', label: 'MÉDICO' },
      { key: 'fecha', label: 'FECHA' }
    ]
  },
  facturacion: {
    titulo: 'Caja, Facturación y Seguros',
    singular: 'Comprobante',
    campos: [
      { name: 'paciente_nombre', label: 'Paciente / Titular', type: 'text', required: true },
      { name: 'concepto', label: 'Concepto de atención', type: 'text', required: true },
      { name: 'monto', label: 'Monto (S/.)', type: 'number', step: '0.01', required: true },
      { name: 'metodo_pago', label: 'Método de pago', type: 'select', options: ['Efectivo', 'Tarjeta / POS', 'Yape / Plin', 'Cobertura Seguro'] },
      { name: 'aseguradora', label: 'Aseguradora', type: 'select', options: ['Ninguna', 'Rimac Seguros', 'Pacífico Salud', 'Mapfre'] },
      { name: 'estado_pago', label: 'Estado', type: 'select', options: ['Pagado', 'Cubierto', 'Pendiente'] }
    ],
    columnas: [
      { key: 'id', label: 'ID' },
      { key: 'paciente_nombre', label: 'PACIENTE' },
      { key: 'concepto', label: 'CONCEPTO' },
      { key: 'monto', label: 'MONTO (S/.)' },
      { key: 'metodo_pago', label: 'PAGO' },
      { key: 'aseguradora', label: 'SEGURO' },
      { key: 'estado_pago', label: 'ESTADO' }
    ]
  },
  inventario: {
    titulo: 'Logística, Inventarios y Operación',
    singular: 'Insumo / Equipo',
    campos: [
      { name: 'insumo', label: 'Nombre del insumo o medicamento', type: 'text', required: true },
      { name: 'categoria', label: 'Categoría', type: 'select', options: ['Material Médico', 'Farmacia Interna', 'Bioseguridad', 'Equipamiento'] },
      { name: 'area', label: 'Área / Almacén', type: 'select', options: ['Almacén Central', 'Emergencia', 'Enfermería', 'Quirófano', 'Laboratorio'] },
      { name: 'stock', label: 'Stock disponible', type: 'number', required: true },
      { name: 'costo_unitario', label: 'Costo unitario (S/.)', type: 'number', step: '0.01', required: true }
    ],
    columnas: [
      { key: 'id', label: 'ID' },
      { key: 'insumo', label: 'INSUMO' },
      { key: 'categoria', label: 'CATEGORÍA' },
      { key: 'area', label: 'ÁREA' },
      { key: 'stock', label: 'STOCK' },
      { key: 'costo_unitario', label: 'COSTO (S/.)' }
    ]
  }
};