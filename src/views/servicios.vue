<script setup>
import sidebar from '@/assets/sidebar.vue';
import {ref} from 'vue'


const getUrl=(name)=>{
    return new URL(`../assets/${name}`,import.meta.url).href
}

const servicios = ref([
    {id:1,nombre:'Cambio de aceite',precio:250,imagen:getUrl('cambioAceiteServicio.png') },
    {id:2,nombre:'Sensores movimiento',precio:130,imagen:getUrl('cambioSensorServicio.png') },
    {id:3,nombre:'Medicion de bujia',precio:600,imagen:getUrl('cambioBujiaServicio.png') },
    {id:4,nombre:'Cambio de voltaje de precion',precio:405,imagen:getUrl('cambioVoltajeServicio.png') },
    {id:5,nombre:'Medicion de voltaje ',precio:56,imagen:getUrl('medicionVoltajeServicio.png') },
    {id:6,nombre:'Cambio de pistones',precio:174,imagen:getUrl('cambioPistonesServicio.png') },
])

const modalServicios=ref(false)


</script>


<template>
<sidebar>
    <div class="flex flex-col space-y-2 ml-55 mt-20">
        <div class="flex flex-row space-x-2">
            <span class=" w-1.5 h-6 rounded-full bg-blue-600"></span>
            <span class="font-inter text-sm text-gray-800">Servicios</span>
        </div>
        <hr class=" border border-gray-200 w-7xl">
        <!-- seccion servicios-->

        <div class="grid grid-cols-3 gap-2 mt-10">
            <div class=" flex flex-row space-x-2 rounded-lg bg-white p-6" v-for=" ser in servicios" :key="ser.id">
                <div class="flex flex-col space-y-2">
                    <img :src="ser.imagen" alt="no imagen" class=" w-25 h-25 object-cover rounded-lg bg-gray-300">
                    <div class="flex flex-row space-x-2">
                        <span class="text-blue-700 font-inter text-xs">Nombre servicio:</span>
                        <span class="font-inter text-xs text-gray-800">{{ ser.nombre }}</span>
                    </div>
                    <div class="flex flex-row space-x-2">
                        <span class="text-blue-700 font-inter text-xs">Precio servicio:</span>
                        <span class="font-inter text-xs text-gray-800">{{ ser.precio }}</span>
                    </div>
                    
                </div>
                
            </div>
        </div>
        <div class="flex flex-row space-x-2 mt-5 ">
            <button @click="modalServicios=true" class=" bg-emerald-600 text-white font-inter text-xs p-2 w-60 rounded-lg cursor-pointer">Nuevo Servicio</button>
        </div>
    </div>

</sidebar>

<transition enter-active-class="transition duration-300 ease-out "
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-95" >
<div class="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-center items-center  z-50 overflow-y-auto p-4" v-if="modalServicios">
    <div class="flex flex-col bg-gray-50 w-xl h-fit 2xl:w-2xl rounded-lg  p-8">
        <div class="flex flex-row space-x-2">
            <span class="w-1.5 h-6 rounded-full bg-blue-600"></span>
            <span class=" font-inter text-sm text-gray-800">Nuevo Servicio</span>
        </div>
        <hr class=" w-lg border border-gray-200 mt-2">
        <div class="grid grid-cols-2 mt-10 gap-2">
            <div class="flex flex-col">
                <label class=" text-xs font-inter text-gray-800">Nombre servicio</label>
                <input type="text" class=" p-2 border border-gray-200 font-inter text-xs focus:outline-none focus:ring-1 focus:ring-blue-200 rounded-lg" placeholder="ej:cambio aceite">
            </div>
            <div class="flex flex-col">
                <label class=" text-xs font-inter text-gray-800">Precio</label>
                <input type="number" class=" p-2 border border-gray-200 font-inter text-xs focus:outline-none focus:ring-1 focus:ring-blue-200 rounded-lg" placeholder="ej:456.67">
            </div>
            <div class="flex flex-col col-span-2">
                <label class=" text-xs font-inter text-gray-800 ">Detalle</label>
                <input type="number" class=" p-2 border border-gray-200 font-inter text-xs focus:outline-none focus:ring-1 focus:ring-blue-200 rounded-lg" placeholder="ej: cambio solo para autos analogos">
            </div>
        </div>
        <div class="flex flex-row space-x-2 mt-10">
            <button class="p-2 bg-emerald-600 text-white font-inter w-60 text-xs rounded-lg cursor-pointer">Nuevo Servicio</button>
            <button @click="modalServicios=false" class="p-2 bg-red-600 text-white font-inter w-60 text-xs rounded-lg cursor-pointer">Cancelar</button>
        </div>
    </div>
</div>
</transition>
</template>