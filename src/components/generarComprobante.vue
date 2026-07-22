<script setup>
// Definición de las Props que recibe el componente
const props = defineProps({
  empresa: {
    type: Object,
    default: () => ({
      nombre: 'Servicios & Soluciones S.R.L.',
      nit: '1029384029',
      direccion: 'Av. Principal #456, Zona Central',
      telefono: '+591 2 2440000',
      ciudad: 'La Paz'
    })
  },
  comprobante: {
    type: Object,
    required: true
  },
  cliente: {
    type: Object,
    required: true
  },
  detalle: {
    type: Array,
    required: true
  },
  totales: {
    type: Object,
    required: true
  }
})

// --- MÉTODOS ---

// Función para formatear los montos a 2 decimales
const formatearMonto = (valor) => {
  return Number(valor || 0).toFixed(2)
}

// Función para abrir la ventana de impresión
const imprimir = () => {
  setTimeout(() => {
    window.print()
  }, 100)
}
</script>

<template>
  <div class="max-w-md mx-auto p-4 bg-gray-100 min-h-screen">
    <!-- Botón de impresión (se oculta al imprimir) -->
    <div class="mb-4 flex justify-between items-center print:hidden">
      <h2 class="text-lg font-bold text-gray-800">Vista Previa Comprobante</h2>
      <button 
        @click="imprimir" 
        class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded shadow transition-colors flex items-center gap-2 cursor-pointer"
      >
        <span>🖨️</span> Imprimir
      </button>
    </div>

    <!-- Ticket Térmico -->
    <div 
      class="ticket-container bg-white p-4 shadow-md mx-auto text-black font-mono text-xs leading-tight border border-gray-200"
    >
      <!-- Cabecera de la Empresa -->
      <div class="text-center border-b border-dashed border-gray-400 pb-3 mb-3">
        <h1 class="font-bold text-sm uppercase">{{ empresa.nombre }}</h1>
        <p>NIT/RUC: {{ empresa.nit }}</p>
        <p>{{ empresa.direccion }}</p>
        <p>Tel: {{ empresa.telefono }}</p>
        <p class="text-[10px] text-gray-600 mt-1">{{ empresa.ciudad }} - Bolivia</p>
      </div>

      <!-- Datos del Comprobante -->
      <div class="border-b border-dashed border-gray-400 pb-2 mb-2">
        <div class="flex justify-between font-bold">
          <span>COMPROBANTE:</span>
          <span>#{{ comprobante.numero }}</span>
        </div>
        <div class="flex justify-between">
          <span>TIPO:</span>
          <span class="uppercase">{{ comprobante.tipo }}</span>
        </div>
        <div class="flex justify-between">
          <span>FECHA:</span>
          <span>{{ comprobante.fecha }}</span>
        </div>
        <div class="flex justify-between">
          <span>HORA:</span>
          <span>{{ comprobante.hora }}</span>
        </div>
      </div>

      <!-- Datos del Cliente -->
      <div class="border-b border-dashed border-gray-400 pb-2 mb-2">
        <p><span class="font-bold">CLIENTE:</span> {{ cliente.nombre }}</p>
        <p><span class="font-bold">NIT/CI:</span> {{ cliente.nitCi }}</p>
        <p v-if="cliente.celular"><span class="font-bold">CELULAR:</span> {{ cliente.celular }}</p>
        <p><span class="font-bold">FORMA PAGO:</span> {{ comprobante.formaPago }}</p>
      </div>

      <!-- Detalle de Ítems / Cuentas -->
      <table class="w-full text-left border-b border-dashed border-gray-400 mb-2">
        <thead>
          <tr class="border-b border-gray-300">
            <th class="py-1">Cant/Concepto</th>
            <th class="py-1 text-right">P.U.</th>
            <th class="py-1 text-right">Subtotal</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(item, index) in detalle" :key="index" class="align-top">
            <td class="py-1 pr-1">
              <div>{{ item.cantidad }}x {{ item.descripcion }}</div>
            </td>
            <td class="py-1 text-right whitespace-nowrap">{{ formatearMonto(item.precioUnitario) }}</td>
            <td class="py-1 text-right whitespace-nowrap font-semibold">{{ formatearMonto(item.subtotal) }}</td>
          </tr>
        </tbody>
      </table>

      <!-- Totales -->
      <div class="space-y-1 border-b border-dashed border-gray-400 pb-2 mb-3">
        <div class="flex justify-between">
          <span>Subtotal:</span>
          <span>Bs {{ formatearMonto(totales.subtotal) }}</span>
        </div>
        <div class="flex justify-between" v-if="totales.descuento > 0">
          <span>Descuento:</span>
          <span>-Bs {{ formatearMonto(totales.descuento) }}</span>
        </div>
        <div class="flex justify-between font-bold text-sm pt-1 border-t border-gray-200">
          <span>TOTAL:</span>
          <span>Bs {{ formatearMonto(totales.total) }}</span>
        </div>
      </div>

      <!-- Leyenda final -->
      <div class="text-center text-[10px] space-y-2">
        <p class="uppercase text-gray-600">¡Gracias por su preferencia!</p>
      </div>
    </div>
  </div>
</template>

<!-- SIN LA PALABRA 'scoped' -->
<style>
/* Estilos en pantalla */
.ticket-container {
  width: 80mm;
  margin: 0 auto;
  box-sizing: border-box;
}

/* Reglas de impresión y PDF */
@media print {
  @page {
    size: 80mm auto;
    margin: 0;
  }

  /* Desactivar bloqueos de modales y contenedores padres */
  * {
    overflow: visible !important;
    filter: none !important;
    backdrop-filter: none !important;
    max-height: none !important;
    max-width: none !important;
  }

  html, body {
    background-color: white !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  /* Ocultar la interfaz general */
  body * {
    visibility: hidden !important;
  }

  /* Hacer visible el ticket */
  .ticket-container, 
  .ticket-container * {
    visibility: visible !important;
  }

  /* Posicionamiento con DESPLAZAMIENTO SUPERIOR */
  .ticket-container {
    position: absolute !important;
    left: 0 !important;
    top: 10mm !important; /* <-- BAJAMOS EL TICKET 10mm PARA QUE NO SE CORTE LA CABECERA */
    width: 80mm !important;
    min-width: 80mm !important;
    max-width: 80mm !important;
    padding: 2mm 4mm 6mm 4mm !important;
    margin: 0 !important;
    background: white !important;
    border: none !important;
    box-shadow: none !important;
    font-size: 11px !important;
  }

  .print\:hidden {
    display: none !important;
  }
}
</style>