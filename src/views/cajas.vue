<script setup>
import sidebar from '@/assets/sidebar.vue';
import {ref} from 'vue'
import RegistrarCaja from '../components/cajas/RegistrarCaja.vue';

const headers=ref(['Nombre servicio','Precio','Fecha','Cliente','Total','Estado','Acciones'])
const movimientos=ref([
    {id:1,nombre_servicio:'cambio de bujias',precio:456.56,fecha:'2026-04-05',cliente:'Pepito perez',total:'1400',estado:'Pagado'},
    {id:2,nombre_servicio:'cambio de bujias',precio:456.56,fecha:'2026-04-05',cliente:'Pepito perez',total:'1400',estado:'Pagado'},
    {id:3,nombre_servicio:'cambio de bujias',precio:456.56,fecha:'2026-04-05',cliente:'Pepito perez',total:'1400',estado:'cancelado'},
    {id:4,nombre_servicio:'cambio de bujias',precio:456.56,fecha:'2026-04-05',cliente:'Pepito perez',total:'1400',estado:'cancelado'},
    {id:5,nombre_servicio:'cambio de bujias',precio:456.56,fecha:'2026-04-05',cliente:'Pepito perez',total:'1400',estado:'Pagado'},
])

const modalListaCaja=ref(true);
const modalRegistrarCaja=ref(false);



const mostrarListaCaja=()=>{
    modalRegistrarCaja.value=false;
    modalListaCaja.value=true;
}


const mostrarRegistrarCaja=()=>{
    modalListaCaja.value=false;
    modalRegistrarCaja.value=true;
}
</script>




<template>
<sidebar>
<div class="flex flex-col space-y-2 mt-15 ml-55">
    <div class="flex flex-row space-x-2">
        
        <span class="font-inter text-lg text-gray-800">Cajas</span>
    </div>
    <hr class=" border border-gray-200 w-6xl mt-2">
    
    <div class="flex flex-row space-x-2 p-1 bg-gray-200 rounded-lg w-60 justify-center mt-5">    
            <span @click="mostrarListaCaja" class="font-inter text-xs text-gray-800 rounded-lg p-2 bg-emerald-300 cursor-pointer">Lista de Cajas</span>
            <span @click="mostrarRegistrarCaja" class="font-inter text-xs text-gray-800 p-2 cursor-pointer">Nueva Caja</span>
    </div>
    <div class="flex flex-col space-y-2 w-6xl bg-white rounded-lg mt-2 p-6" v-if="modalListaCaja">
        <div class="flex flex-row space-x-2 items-center mt-10">
            <label class=" font-inter text-xs text-gray-800">Buscar Cajas / Fecha</label>
            <input type="text" class=" p-2 border border-gray-200 rounded-lg font-inter text-xs bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 ">
            <button class=" p-2 font-inter text-xs text-white bg-emerald-600 rounded-lg w-50 cursor-pointer">Buscar caja</button>
        </div>
        <div class="flex flex-row space-x-2 mt-5">
            <span class="font-inter text-xs text-gray-800">Nro Caja: </span>
            <span class=" font-inter text-sm text-blue-600">64</span>
        </div>
        <!-- tabla de movimientos del dia CAJA-->
         <div class="flex flex-col w-5xl rounded-lg border border-gray-300 bg-white">
            <div class="max-h-96 overflow-y-auto mt-4">
                <table class="w-full text-left border-collapse">
                    
                    <thead class="sticky top-0 z-10  text-xs font-light font-inter text-gray-600">
                        <tr>
                            <th v-for="item in headers" :key="item" class="px-6 py-4 font-semibold text-left">
                                {{ item }}             
                            </th>
                        </tr>
                    </thead>
                    
                    <tbody class="divide-y divide-gray-200 bg-white text-xs font-outfit text-slate-700">
                        <tr v-if="movimientos.length===0" class=" hover:bg-slate-100 transition-colors ">
                            <td class="p-4 text-center font-inter text-xs mx-auto">No se encontraron movimientos</td>
                        </tr>
                        <tr v-for="item in movimientos" :key="item.id" class="hover:bg-slate-100 transition-colors text-xs font-inter text-gray-600">
                            
                            <td class="px-6 py-4 whitespace-nowrap truncate">{{ item.nombre_servicio }}</td>
                            <td class="px-6 py-2">{{ item.precio }}</td>
                            <td class="px-6 py-2">{{ item.fecha }}</td>
                            <td class="px-6 py-2 ">{{ item.cliente }}</td>
                            <td class="px-6 py-2 ">{{ item.total }}</td>
                            <td class="px-6 py-2" :class="item.estado==='cancelado' ? 'text-red-700' :'text-green-700'">{{ item.estado }}</td>
                            <td class="flex flex-row space-x-2 px-6 py-4">
                                <button @click="viewProducto(item)"  class="bg-transparent border border-blue-500 hover:bg-blue-100 text-xs text-white  py-2 px-2 rounded-xl cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 795 614"><path fill="#0284c7" d="M397.25 278c38 0 69 31 69 69s-31 68-69 68s-68-30-68-68s30-69 68-69m0-170c226 0 389 212 389 212c11 14 11 39 0 53c0 0-163 212-389 212s-389-212-389-212c-11-14-11-39 0-53c0 0 163-212 389-212m0 410c94 0 171-77 171-171s-77-171-171-171s-171 77-171 171s77 171 171 171"/></svg>
                                </button>
                                <button class="bg-transparent border border-red-400 hover:bg-red-100 text-white text-xs py-2 px-2 rounded-xl cursor-pointer">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><g fill="none"><path d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z"/><path fill="#e11d48" d="M20 5a1 1 0 1 1 0 2h-1l-.003.071l-.933 13.071A2 2 0 0 1 16.069 22H7.93a2 2 0 0 1-1.995-1.858l-.933-13.07L5 7H4a1 1 0 0 1 0-2zm-6-3a1 1 0 1 1 0 2h-4a1 1 0 0 1 0-2z"/></g></svg>                                    
                                </button>
                            </td>
                        </tr>
                    </tbody>
                    
                </table>
        
            </div>
        </div>
        
        <!--fin de tabla movimientos-->
        <div class="flex flex-row space-x-4 mt-5">
            <div class="flex flex-row space-x-2  bg-emerald-100 p-2  rounded-lg  w-60">
                <span class=" font-inter text-xs text-gray-800">Monto inicial</span>
                <span class="font-inter text-sm text-emerald-600 font-bold">678 Bs</span>
            </div>
            <div class="flex flex-row space-x-2 rounded-lg w-60 p-2 bg-blue-200  ">
                <span class="font-inter text-xs text-gray-800">Monto en efectivo</span>
                <span class="font-inter text-sm text-blue-600">2500 Bs</span>
            </div>
            <div class="flex flex-row space-x-2 rounded-lg w-60 p-2 bg-blue-200  ">
                <span class="font-inter text-xs text-gray-800">Monto en QR</span>
                <span class="font-inter text-sm text-blue-600">1600 Bs</span>
            </div>
            <div class="flex flex-row space-x-2 rounded-lg w-60 p-2 bg-yellow-200  ">
                <span class="font-inter text-xs text-gray-800">Monto Total Dia</span>
                <span class="font-inter text-sm text-yellow-700">4600 Bs</span>
            </div>
        </div>
        
        
    </div>
    <div class="flex flex-row space-x-2 mt-5" v-if="modalListaCaja">
        <button class=" flex flex-row space-x-2 items-center justify-center p-2 bg-emerald-600 text-white font-inter text-xs w-50 rounded-lg cursor-pointer ">Generar Reporte PDF <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="#ffffff" d="M9 12.5h1v-2h1q.425 0 .713-.288T12 9.5v-1q0-.425-.288-.712T11 7.5H9zm1-3v-1h1v1zm3 3h2q.425 0 .713-.288T16 11.5v-3q0-.425-.288-.712T15 7.5h-2zm1-1v-3h1v3zm3 1h1v-2h1v-1h-1v-1h1v-1h-2zM8 18q-.825 0-1.412-.587T6 16V4q0-.825.588-1.412T8 2h12q.825 0 1.413.588T22 4v12q0 .825-.587 1.413T20 18zm-4 4q-.825 0-1.412-.587T2 20V6h2v14h14v2z"/></svg> </button>
        <button class=" flex flex-row space-x-2 items-center justify-center p-2 bg-blue-600 text-white font-inter text-xs w-50 rounded-lg cursor-pointer ">Imprimir Reporte <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16"><path fill="none" stroke="#ffffff" stroke-linejoin="round" d="M7.563 1.545H2.5v10.91h9V5.364M7.563 1.545L11.5 5.364M7.563 1.545v3.819H11.5m-7 9.136h9v-7M4 7.5h6M4 5h2m-2 5h6"/></svg> </button>
    </div>
    
    <!-- Registrar cajas-->
     <RegistrarCaja v-if="modalRegistrarCaja" />
</div>

</sidebar>




</template>