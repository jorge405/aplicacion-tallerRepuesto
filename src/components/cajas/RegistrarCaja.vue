<script setup>
import { ref, computed } from 'vue'
import GenerarComprobante from '../generarComprobante.vue'; // <-- 1. Importación añadida

const repuestos = ref([
  { id: 1, nombre: 'senrores y actuadores', precio: 456.67, marca: 'bosh', descripcion: 'sensor de oxigeno', imagen: '../assets/sensor.jpg', cantidad: 10 },
  { id: 2, nombre: 'senrores y actuadores', precio: 456.67, marca: 'bosh', descripcion: 'sensor de oxigeno', imagen: '../assets/sensor.jpg', cantidad: 10 },
  { id: 3, nombre: 'senrores y actuadores', precio: 456.67, marca: 'bosh', descripcion: 'sensor de oxigeno', imagen: '../assets/sensor.jpg', cantidad: 10 },
  { id: 4, nombre: 'senrores y actuadores', precio: 456.67, marca: 'bosh', descripcion: 'sensor de oxigeno', imagen: '../assets/sensor.jpg', cantidad: 10 },
])

const servicio = ref([
  { id: 1, nombre: 'Cambio de aceite', precio: 45.67 },
  { id: 2, nombre: 'revision de bujias', precio: 674.45 },
  { id: 3, nombre: 'medicion de aire comprimido', precio: 345.45 }
])

const servicioSeleccionado = ref([])
const repuestosSeleccionados = ref([]) // Lista final mostrada en la vista principal
const repuestosTemporales = ref([])    // Lista temporal manejada dentro del modal
const itemSeleccionados = ref([])

const modalMonto = ref(false)
const modalServicio = ref(false)
const modalRepuestos = ref(false)
const modalComprobante = ref(false) // <-- 2. Modal para el ticket añadido

const seleccionado = ref('')

// --- 3. Nuevos campos para el cliente ---
const clienteNombre = ref('')
const clienteNitCi = ref('')
const clienteCelular = ref('')

// --- Lógica de Servicios ---
const itemSeleccionado = () => {
  if (!seleccionado.value) return
  itemSeleccionados.value.push(seleccionado.value)
  seleccionado.value = ''
}

const guardarServicio = () => {
  servicioSeleccionado.value = [...itemSeleccionados.value]
  modalServicio.value = false
  itemSeleccionados.value = []
}

const borrarSeleccion = (index) => {
  servicioSeleccionado.value.splice(index, 1)
}

// --- Lógica de Repuestos ---
const abrirModalRepuestos = () => {
  repuestosTemporales.value = [...repuestosSeleccionados.value]
  modalRepuestos.value = true
}

const agregarRepuesto = (rep) => {
  const existe = repuestosTemporales.value.some(r => r.id === rep.id)
  if (!existe) {
    repuestosTemporales.value.push(rep)
  }
}

const borrarRepuestoTemporal = (index) => {
  repuestosTemporales.value.splice(index, 1)
}

const guardarRepuestos = () => {
  repuestosSeleccionados.value = [...repuestosTemporales.value]
  modalRepuestos.value = false
}

const borrarRepuestoSeleccionado = (index) => {
  repuestosSeleccionados.value.splice(index, 1)
}

// --- 4. Propiedades Computadas para estructurar los datos hacia GenerarComprobante.vue ---
const datosComprobante = computed(() => {
  const fechaActual = new Date()
  return {
    numero: '001-' + Math.floor(1000 + Math.random() * 9000),
    tipo: 'Servicio / Venta',
    fecha: fechaActual.toLocaleDateString('es-BO'),
    hora: fechaActual.toLocaleTimeString('es-BO', { hour: '2-digit', minute: '2-digit' }),
    formaPago: 'Efectivo'
  }
})

const datosCliente = computed(() => ({
  nombre: clienteNombre.value || 'Sin Nombre',
  nitCi: clienteNitCi.value || '0',
  celular: clienteCelular.value || '-'
}))

const datosDetalle = computed(() => {
  const itemsServicios = servicioSeleccionado.value.map(s => ({
    descripcion: `[Servicio] ${s.nombre}`,
    cantidad: 1,
    precioUnitario: Number(s.precio || 0),
    subtotal: Number(s.precio || 0)
  }))

  const itemsRepuestos = repuestosSeleccionados.value.map(r => ({
    descripcion: `[Repuesto] ${r.nombre}`,
    cantidad: 1,
    precioUnitario: Number(r.precio || 0),
    subtotal: Number(r.precio || 0)
  }))

  return [...itemsServicios, ...itemsRepuestos]
})

const datosTotales = computed(() => {
  const subtotal = datosDetalle.value.reduce((acc, item) => acc + item.subtotal, 0)
  return {
    subtotal: subtotal,
    descuento: 0,
    total: subtotal,
    montoLiteral: 'Monto total calculado'
  }
})
</script>

<template> 
  <!-- nueva caja-->
  <div class="flex flex-col space-y-2 w-6xl bg-white rounded-lg mt-5 p-6">
    <div class="flex flex-row space-x-2 items-center mt-5">
      <button @click="modalMonto=true" class="bg-emerald-600 text-white p-2 w-50 rounded-lg font-inter text-xs cursor-pointer">Nueva caja</button>
    </div>
    <div class="flex flex-row space-x-2 p-2 justify-between mt-5">
      <div class="flex flex-row space-x-2">
        <span class="font-inter text-xs text-gray-800">Monto Inicial:</span>
        <span class="font-inter text-sm text-gray-800">1500 Bs</span>
      </div>
      <div class="flex flex-row space-x-2">
        <span class="font-inter text-xs text-gray-800">Fecha:</span>
        <span class="font-inter text-xs text-gray-800">08 de julio de 2026</span>
      </div>
    </div>

    <!-- selección de servicio y repuestos-->
    <div class="grid grid-cols-2 gap-2">
      <!-- lista de servicios seleccionados-->
      <div class="flex flex-col space-y-2 border border-gray-200 rounded-lg p-6 h-58 overflow-auto">
        <button @click="modalServicio=true" class="p-2 bg-emerald-600 text-white font-inter text-xs rounded-lg w-70 cursor-pointer">Seleccionar servicio...</button>
        <span class="font-inter text-xs text-gray-800 px-6 mt-10" v-if="servicioSeleccionado.length===0">No hay servicios seleccionados</span>
        <span class="flex flex-row justify-between p-2 border border-gray-200 rounded-lg font-inter text-xs text-gray-800" v-for="(item,index) in servicioSeleccionado" :key="index">
          {{ item.nombre }} - <strong>{{ item.precio }} Bs</strong>
          <button @click="borrarSeleccion(index)" class="text-sm text-red-600 font-bold cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="#e11d48" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z"/></svg>
          </button>
        </span>
      </div>

      <!-- lista de repuestos seleccionados (TABLA PRINCIPAL) -->
      <div class="flex flex-col space-y-2 border border-gray-200 rounded-lg p-6 h-58 overflow-auto">
        <button @click="abrirModalRepuestos" class="p-2 bg-emerald-600 text-white font-inter text-xs rounded-lg w-70 cursor-pointer">Seleccionar repuestos...</button>
        <span class="font-inter text-xs text-gray-800 px-6 mt-10" v-if="repuestosSeleccionados.length===0">No hay repuestos seleccionados</span>
        <span class="flex flex-row justify-between items-center p-2 border border-gray-200 rounded-lg font-inter text-xs text-gray-800" v-for="(item,index) in repuestosSeleccionados" :key="index">
          <span>{{ item.nombre }} - <strong>{{ item.precio }} Bs</strong></span>
          <button @click="borrarRepuestoSeleccionado(index)" class="text-sm text-red-600 font-bold cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="#e11d48" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z"/></svg>
          </button>
        </span>
      </div>
    </div>
    
    <div class="flex flex-col space-y-2">
      <span class="font-inter text-sm text-gray-800">Datos para el comprobante</span>
      <div class="grid grid-cols-4 mt-5 gap-2 border-t p-6 border-gray-200">
        <div class="flex flex-col space-y-2">
          <label class="font-inter text-xs text-gray-800">Nombre cliente</label>
          <input v-model="clienteNombre" type="text" class="p-2 border border-gray-200 rounded-lg font-inter text-xs focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="ej: jorge luna">
        </div>
        <div class="flex flex-col space-y-2">
          <label class="font-inter text-xs text-gray-800">Nit / CI</label>
          <input v-model="clienteNitCi" type="text" class="p-2 border border-gray-200 rounded-lg font-inter text-xs focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="ej:4564643">
        </div>
        <div class="flex flex-col space-y-2">
          <label class="font-inter text-xs text-gray-800">Celular</label>
          <input v-model="clienteCelular" type="text" class="p-2 border border-gray-200 rounded-lg font-inter text-xs focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="ej:76866433">
        </div>
      </div>

      <!-- Botón para disparar la generación e impresión del comprobante -->
      <div class="flex justify-end pt-2">
        <button 
          @click="modalComprobante = true"
          :disabled="datosDetalle.length === 0"
          class="p-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-inter text-xs rounded-lg transition-colors cursor-pointer flex items-center gap-2"
        >
          <span>📄</span> Generar Comprobante (Bs {{ datosTotales.total.toFixed(2) }})
        </button>
      </div>
    </div>
  </div>

  <!-- Modal Abrir Caja -->
  <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 overflow-y-auto p-4" v-if="modalMonto">
      <div class="flex flex-col bg-gray-50 w-lg h-fit rounded-lg p-8">
        <div class="flex flex-row space-x-2 items-center">
          <span class="w-1.5 h-6 rounded-full bg-blue-600"></span>
          <span class="font-inter text-sm text-gray-800">Abrir Caja</span>
        </div>
        <div class="flex flex-row space-x-2 mt-10 items-center">
          <label class="font-inter text-xs text-gray-800">Monto inicial</label>
          <input type="text" class="w-40 p-2 border border-gray-200 rounded-lg font-inter text-xs focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="ej:1200 bs">
          <button class="p-2 bg-emerald-600 font-inter text-xs text-white w-40 rounded-lg cursor-pointer">Registrar</button>
          <button @click="modalMonto=false" class="p-2 bg-red-600 font-inter text-xs text-white w-40 rounded-lg cursor-pointer">Cancelar</button>
        </div>
      </div>
    </div>
  </transition>

  <!-- Modal Seleccionar Servicio -->
  <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 overflow-y-auto p-4" v-if="modalServicio">
      <div class="flex flex-col bg-gray-50 w-5xl rounded-lg p-8">
        <div class="flex flex-row space-x-2 items-center">
          <span class="w-1.5 h-6 rounded-full bg-blue-600"></span>
          <span class="font-inter text-sm text-gray-800">Seleccionar servicio</span>
        </div>
        <div class="flex flex-row space-x-2 items-center mt-10">
          <label class="font-inter text-xs text-gray-800">Selecciona el servicio: </label>
          <select v-model="seleccionado" @change="itemSeleccionado" class="w-80 p-2 border border-gray-200 bg-white font-inter text-xs focus:outline-none focus:ring-2 focus:ring-blue-200 rounded-lg">
            <option value="" disabled selected>selecciona el servicio</option>
            <option :value="item" v-for="item in servicio" :key="item.id">{{ item.nombre }}</option>
          </select>     
        </div>
        <div class="flex flex-col border border-gray-200 rounded-lg p-4 mt-5 h-64 overflow-auto space-y-2">
          <span class="font-inter text-xs text-gray-800">Servicios seleccionados</span>
          <span class="flex flex-row justify-between p-2 border border-gray-200 font-inter text-xs rounded-lg" v-for="(item,index) in itemSeleccionados" :key="index">
            {{ item.nombre }}
            <span class="text-sm text-red-600 font-bold cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><path fill="#e11d48" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z"/></svg></span>
          </span>
        </div>
        <div class="flex flex-row space-x-2 mt-5">
          <button @click="guardarServicio" class="p-2 rounded-lg bg-blue-700 text-white font-inter text-xs cursor-pointer">Guardar</button>
          <button @click="modalServicio=false" class="p-2 rounded-lg bg-red-700 text-white font-inter text-xs cursor-pointer">Cancelar</button>
        </div>
      </div>
    </div>
  </transition>

  <!-- Modal Seleccionar Repuestos -->
  <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 overflow-y-auto p-4" v-if="modalRepuestos">
      <div class="flex flex-col bg-gray-50 w-5xl h-fit rounded-lg p-8">
        <div class="flex flex-row space-x-2">
          <span class="w-1.5 h-6 rounded-full bg-blue-600"></span>
          <span class="font-inter text-sm text-gray-600">Seleccionar Repuestos</span>
        </div>

        <div class="flex flex-row space-x-2 items-center mt-5">
          <label class="font-inter text-xs text-gray-800">Buscar repuestos</label>
          <input type="text" class="w-70 p-2 border border-gray-200 rounded-lg font-inter text-xs focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="ej: bujias de acero">
          <button class="font-inter text-xs text-white bg-blue-600 rounded-lg p-2 cursor-pointer">Buscar repuesto</button>
        </div>

        <!-- Catálogo de Repuestos Disponibles -->
        <div class="flex flex-col space-y-2 mt-5 h-48 overflow-y-auto border border-gray-200 p-2 rounded-lg bg-white">
          <div 
            v-for="rep in repuestos" 
            :key="rep.id" 
            @click="agregarRepuesto(rep)"
            class="flex flex-row justify-between items-center border border-gray-200 hover:border-blue-500 rounded-lg p-3 cursor-pointer transition-colors"
          >
            <div class="flex flex-row space-x-3 items-center">
              <img src="#" alt="no imagen" class="rounded-lg object-cover w-10 h-10 bg-gray-300">
              <div class="flex flex-col">
                <span class="font-inter text-xs text-gray-800 font-semibold">{{ rep.nombre }}</span>
                <span class="font-inter text-xs text-gray-500">{{ rep.marca }} - {{ rep.descripcion }}</span>
              </div>
            </div>
            <div class="flex items-center space-x-3">
              <span class="font-inter text-xs font-bold text-gray-800">{{ rep.precio }} Bs</span>
              <button class="p-1 bg-emerald-600 text-white rounded text-xs px-2 font-inter">Seleccionar</button>
            </div>
          </div>
        </div>

        <!-- Lista de Repuestos Seleccionados dentro del Modal -->
        <div class="flex flex-col space-y-2 mt-5">
          <span class="font-inter text-xs text-gray-800 font-semibold">Repuestos elegidos ({{ repuestosTemporales.length }}):</span>
          <div class="flex flex-col space-y-2 max-h-36 overflow-y-auto border border-gray-200 p-2 rounded-lg bg-white">
            <span v-if="repuestosTemporales.length === 0" class="font-inter text-xs text-gray-400 p-2 text-center">
              Haz clic en uno de los repuestos de arriba para añadirlo.
            </span>
            <div 
              v-for="(item, index) in repuestosTemporales" 
              :key="index"
              class="flex flex-row justify-between items-center p-2 bg-gray-50 border border-gray-200 rounded-lg font-inter text-xs text-gray-800"
            >
              <span>{{ item.nombre }} ({{ item.precio }} Bs)</span>
              <button @click="borrarRepuestoTemporal(index)" class="text-red-600 font-bold cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="#e11d48" d="M9 3v1H4v2h1v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6h1V4h-5V3zM7 6h10v13H7zm2 2v9h2V8zm4 0v9h2V8z"/></svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Acciones del Modal -->
        <div class="flex flex-row space-x-2 mt-5">
          <button @click="guardarRepuestos" class="font-inter text-xs text-white p-2 bg-blue-600 w-60 rounded-lg cursor-pointer">Guardar</button>
          <button @click="modalRepuestos=false" class="font-inter text-xs text-white p-2 bg-red-600 w-60 rounded-lg cursor-pointer">Cancelar</button>
        </div>
      </div>
    </div>
  </transition>

  <!-- Modal para Visualizar e Imprimir Comprobante -->
  <transition enter-active-class="transition duration-300 ease-out" enter-from-class="opacity-0 scale-95" enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-200 ease-in" leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 overflow-y-auto p-4" v-if="modalComprobante">
      <div class="relative bg-white rounded-lg p-6 max-h-[90vh] overflow-y-auto">
        <button @click="modalComprobante = false" class="absolute top-2 right-2 text-gray-500 hover:text-red-600 font-bold text-lg print:hidden cursor-pointer">
          ✕
        </button>
        <GenerarComprobante 
          :comprobante="datosComprobante"
          :cliente="datosCliente"
          :detalle="datosDetalle"
          :totales="datosTotales"
        />
      </div>
    </div>
  </transition>
</template>