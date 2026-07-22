<script setup>
import sidebar from '../assets/sidebar.vue';
import { ref } from 'vue';


const getURL=(name)=>{
    return new URL(`../assets/${name}`,import.meta.url).href
}

const repuestos=ref([
    {id:1,nombre:'sensores y actuadores',precio:456.67,marca:'bosh',descripcion:'sensor de oxigeno',imagen:getURL('sensorRepuesto.png'),cantidad:10},
    {id:2,nombre:'sensores y MAF',precio:456.67,marca:'denso',descripcion:'sensor de oxigeno',imagen:getURL('sensorMafRepuesto.png'),cantidad:10},
    {id:3,nombre:'modulo de encendido',precio:456.67,marca:'sawers',descripcion:'sensor de oxigeno',imagen:getURL('sensorRepuesto.png'),cantidad:10},
    {id:4,nombre:'senrores y actuadores',precio:456.67,marca:'EPY electronica',descripcion:'sensor de oxigeno',imagen:getURL('sensorMafRepuesto.png'),cantidad:10},
    {id:5,nombre:'resistencias',precio:456.67,marca:'bosh',descripcion:'sensor de oxigeno',imagen:getURL('sensorRepuesto.png'),cantidad:10},
    {id:6,nombre:'capacitores',precio:456.67,marca:'sawers',descripcion:'sensor de oxigeno',imagen:getURL('sensorMafRepuesto.png'),cantidad:10},
    {id:7,nombre:'microcontroladores',precio:456.67,marca:'bosh',descripcion:'sensor de oxigeno',imagen:getURL('sensorRepuesto.png'),cantidad:10},
    {id:8,nombre:'diodo alternador',precio:456.67,marca:'denso',descripcion:'sensor de oxigeno',imagen:getURL('sensorMafRepuesto.png'),cantidad:10},
    {id:9,nombre:'valvula IAC',precio:456.67,marca:'bosh',descripcion:'sensor de oxigeno',imagen:getURL('sensorRepuesto.png'),cantidad:10},
    {id:10,nombre:'sensores ABS',precio:456.67,marca:'EPY electronica',descripcion:'sensor de oxigeno',imagen:getURL('sensorMafRepuesto.png'),cantidad:10},
    {id:11,nombre:'inyectores',precio:456.67,marca:'CAR STYLE',descripcion:'sensor de oxigeno',imagen:getURL('sensorRepuesto.png'),cantidad:10},
    {id:12,nombre:'Bobinas',precio:456.67,marca:'bosh',descripcion:'sensor de oxigeno',imagen:getURL('sensorMafRepuesto.png'),cantidad:10}
    
])

const modalRepuesto=ref(false);
const modalRepuestoMasivo=ref(false)


</script>   



<template>
<sidebar> 

<div class="flex flex-col ml-55 mt-20">
<!-- cabecera-->    
<div class="flex flex-row space-x-2">
    <span class="w-1.5 h-6 bg-blue-600 rounded-full"></span>
    <span class="font-inter text-sm text-gray-800">Repuestos Categorias</span>
</div>
<hr class=" w-7xl border border-gray-200 mt-5"/>
<!-- fin cabecera-->


<!-- categorias electronicos-->
<div class=" grid grid-cols-4 gap-x-4 mt-10">
    <div class=" flex flex-row bg-white rounded-lg font-inter text-xs p-4">
        <img src="../assets/sensorElectronico.png" alt="no hay imagen" class=" object-cover w-25 h-25 rounded-lg bg-gray-400">
        <div class=" flex flex-col ml-2 mt-2">
            <span class=" font-inter text-xs text-gray-800">Sensores y actuadores</span>
            <button class="bg-blue-800 p-2 rounded-lg w-40 font-inter text-xs mt-5 text-white">Seleccionar</button>
        </div>
    </div>
    <div class=" flex flex-row bg-white rounded-lg font-inter text-xs p-4">
        <img src="../assets/unidadControl.png" alt="no hay imagen" class=" object-cover w-25 h-25 rounded-lg bg-gray-400">
        <div class=" flex flex-col ml-2 mt-2">
            <span class=" font-inter text-xs text-gray-800">Unidades de control</span>
            <button class="bg-blue-800 p-2 rounded-lg w-40 font-inter text-xs mt-5 text-white">Seleccionar</button>
        </div>
    </div>
    <div class=" flex flex-row bg-white rounded-lg font-inter text-xs p-4">
        <img src="../assets/alternadoresMotor.png" alt="no hay imagen" class=" object-cover w-25 h-25 rounded-lg bg-gray-400">
        <div class=" flex flex-col ml-2 mt-2">
            <span class=" font-inter text-xs text-gray-800">Alternadores y motores de arranque</span>
            <button class="bg-blue-800 p-2 rounded-lg w-40 font-inter text-xs mt-5 text-white">Seleccionar</button>
        </div>
    </div>
    <div class=" flex flex-row bg-white rounded-lg font-inter text-xs p-4">
        <img src="../assets/controlYseguridad.png" alt="no hay imagen" class=" object-cover w-25 h-25 rounded-lg bg-gray-400">
        <div class=" flex flex-col ml-2 mt-2">
            <span class=" font-inter text-xs text-gray-800">Modulos de confort y seguridad</span>
            <button class="bg-blue-800 p-2 rounded-lg w-40 font-inter text-xs mt-5 text-white">Seleccionar</button>
        </div>
    </div>
    
</div>
<!-- fin  categorias electronicos-->

<!-- Lista de repuestos-->
<div class="flex flex-row space-x-2 mt-10 justify-between">
    <div class="flex flex-row space-x-2">
        <span class="w-1.5 h-6 bg-blue-600 rounded-full"></span>
        <span class="font-inter text-sm text-gray-800">Lista de Repuestos</span>
    </div>
    <div class="flex flex-row space-x-2 items-center">
        <span class=" font-inter text-xs text-gray-800">Buscar</span>
        <input type="text" class="p-2 w-70 rounded-lg font-inter text-xs text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder=" buscar repuestos">
    </div>
    
</div>
    

<div class=" grid grid-cols-4 gap-2 mt-5">
    <div class="flex flex-row space-x-2 p-6 font-inter text-xs bg-white rounded-lg" v-for=" rep in repuestos" :key="rep.id">
        <img :src="rep.imagen" alt=" no existe" class=" w-25 h-25 object-cover rounded-lg bg-gray-400">
        <div class="flex flex-col space-y-2">
            <span>Nombre repuesto: {{ rep.nombre }}</span>
            <span>Precio: {{ rep.precio }}</span>
            <span>Marca: {{ rep.marca }}</span>
        </div>
    </div>
</div>
<div class="flex flex-row space-x-2 mt-5 ">
    <button @click="modalRepuesto=true" class=" p-2 w-60 font-inter text-xs rounded-lg text-white bg-emerald-600 cursor-pointer ">Nuevo Repuesto</button>
    <button @click="modalRepuestoMasivo=true" class=" p-2 w-60 font-inter text-xs rounded-lg text-white bg-emerald-600 cursor-pointer ">Nuevo Repuesto Masivo</button>
</div>

</div>

</sidebar>

<!-- modal registrara nuevo repuesto-->
<transition     enter-active-class="transition duration-300 ease-out "
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-95">
<div class="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-center  z-50 overflow-y-auto p-4" v-if="modalRepuesto">
    <div class="flex flex-col bg-gray-50 w-lg h-fit 2xl:w-4xl rounded-lg  p-8">
        <div class="flex flex-row justify-between">
            <div class="flex flex-row space-x-2">
                <span class=" w-1.5 h-6 rounded-full bg-blue-600"></span>
                <span class=" font-inter text-sm text-gray-800">Nuevo Repuesto</span>
            </div>
            <span class=" cursor-pointer text-red-600 font-bold text-lg" @click="modalRepuesto=false">X</span>
        </div>

        <!-- formulario para registrar compra-->
        <div class="grid grid-cols-4 gap-2 mt-10">
            <div class="flex flex-col space-y-2 col-span-2">
                <label class="font-inter text-xs text-gray-800">Nombre Repuesto</label>
                <input type="text" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder=" nombre repuesto">
            </div>
            <div class="flex flex-col space-y-2 col-span-1">
                <label class="font-inter text-xs text-gray-800">Marca</label>
                <input type="text" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder=" ej:Bosh">
            </div>
            <div class="flex flex-col space-y-2 col-span-1">
                <label class="font-inter text-xs text-gray-800">Precio compra</label>
                <input type="number" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder=" ej:456.67">
            </div>
            <div class="flex flex-col space-y-2 col-span-2">
                <label class="font-inter text-xs text-gray-800">Descripcion</label>
                <input type="text" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder=" ej: sensor de oxigeno">
            </div>
            <div class="flex flex-col space-y-2 col-span-1">
                <label class="font-inter text-xs text-gray-800">Numero de serie</label>
                <input type="text" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder=" ej:343565775644">
            </div>
            <div class="flex flex-col space-y-2 col-span-1">
                <label class="font-inter text-xs text-gray-800">Voltaje / V</label>
                <select class=" p-2 font-inter text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all ">
                    <option value="" selected disabled>selecciona</option>
                    <option value="1">12 V.</option>
                    <option value="2">24 V.</option>
                </select>
            </div>
            <div class="flex flex-col space-y-2 ">
                <label class="font-inter text-xs text-gray-800">Motor / cilindro</label>
                <select class=" p-2 font-inter text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all ">
                    <option value="" selected disabled>selecciona</option>
                    <option value="1">1.8.L</option>
                    <option value="2">2.4 L</option>
                </select>
            </div>
            <div class="flex flex-col space-y-2 ">
                <label class="font-inter text-xs text-gray-800">Tipo de señal</label>
                <select class=" p-2 font-inter text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all ">
                    <option value="" selected disabled>selecciona</option>
                    <option value="1">Digital</option>
                    <option value="2">Analogica</option>
                </select>
            </div>
        </div>
        
        <!-- campos de compra-->
        <div class=" grid grid-cols-3 mt-10 gap-2">
            <div class="flex flex-col space-y-2">
                <label class=" font-inter text-xs text-gray-800"> Proveedor</label>
                <select class=" p-2 font-inter text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all ">
                    <option value="" selected disabled>selecciona</option>
                    <option value="1">Proveedor 1</option>
                    <option value="2">Proveedor 2</option>
                </select>
            </div>
            <div class="flex flex-col space-y-2">
                <label class="font-inter text-xs text-gray-800">Fecha compra</label>
                <input type="text" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder=" aaa/mm/dd">
            </div>
            <div class="flex flex-col space-y-2">
                <label class="font-inter text-xs text-gray-800">Cantidad</label>
                <input type="number" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder="ej:45 unid.">
            </div>
        </div>
        <div class="flex flex-row space-x-2 mt-10">
            <label for="">Total</label>
            <input type="text" class=" p-2  font-inter text-xs text-gray-800 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-200 transition-all" placeholder=" ej: 456.67">
            <button class=" font-inter text-xs p-2 rounded-lg bg-emerald-600 text-white w-70 cursor-pointer">Registrar Repuesto</button>
        </div>
        <!-- fin de formulario registro repuestos -->
    </div>
    
</div>

</transition>

<transition  enter-active-class="transition duration-300 ease-out"
                enter-from-class="opacity-0 scale-95"
                enter-to-class="opacity-100 scale-100"
                leave-active-class="transition duration-200 ease-in"
                leave-from-class="opacity-100 scale-100"
                leave-to-class="opacity-0 scale-95">
    <div class="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-center items-center z-50 overflow-y-auto p-4" v-if="modalRepuestoMasivo">
        <div class="bg-gray-50 w-lg h-fit 2xl:w-lg rounded-lg  p-8">
            <div class=" flex flex-row space-x-2">
                <span class="w-1.5 h-6 rounded-full bg-blue-600"></span>
                <span class=" font-outfit text-sm text-gray-800">Registrar Repuesto Masivo</span>
            </div>
            <hr class="border border-gray-200 w-full mt-5">
            <div class="flex flex-col">
                <button class="flex flex-row justify-center space-x-2 bg-emerald-600 p-2 rounded-lg font-outfit text-xs text-white">Cargar lista<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24"><g stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path fill="#ffffff" fill-opacity="0" stroke-dasharray="20" d="M12 15h2v-6h2.5l-4.5 -4.5M12 15h-2v-6h-2.5l4.5 -4.5"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.5s" values="20;0"/><animate fill="freeze" attributeName="fill-opacity" begin="0.7s" dur="0.4s" to="1"/></path><path fill="none" stroke-dasharray="14" stroke-dashoffset="14" d="M6 19h12"><animate fill="freeze" attributeName="stroke-dashoffset" begin="0.5s" dur="0.2s" to="0"/></path></g></svg></button>
            </div>
            <div class="grid grid-cols-2 gap-x-2 mt-5">
                <button class="p-2 bg-blue-600 rounded-lg font-outfit text-xs text-white  cursor-pointer">Registrar Repuesto masivo</button>
                <button @click="modalRepuestoMasivo=false" class="p-2 bg-red-600 rounded-lg font-outfit text-xs text-white cursor-pointer">Cancelar</button>
            </div>
        </div>
    </div>
    </transition>
</template>