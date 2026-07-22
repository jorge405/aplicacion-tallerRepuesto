<script>
import img1 from '../assets/fondoLogo.jpg';

export default{
    data(){
        return{
            img1:img1,
            imgExists:true
        }
    },
    mounted(){
        const img= new Image()
        img.src=this.img1
        img.onerror=()=>{ this.imgExists=false}
    },
    methods:{
        getBgurl(){
            return this.imgExists ? this.img1 : this.image2
        },
        iniciarSession(){
            this.$router.push('/repuestos')
        }
    }
}
</script>


<template>
<div class=" fixed min-h-screen min-w-screen bg-cover bg-no-repeat" :style="{ backgroundImage: `url(${getBgurl()})`}">
<div class="flex flex-col w-sm bg-slate-800 mx-auto mt-40 rounded-xl z-50 shadow-xl shadow-sky-900 ">
<p class=" text-white font-Outfit text-lg mt-5 mx-auto">Inicio de session</p>
<hr class=" text-sky-950 border-2 mt-5 w-xs mx-auto ">
<div class=" flex flex-col ml-8 mt-8">
    <label class=" text-white font-Outfit text-sm mb-2">Usuario</label>
    <input type="text" class=" text-sm p-2 rounded-xl border bg-white/80 border-gray-200 w-xs placeholder:text-xs focus:border-sky-300 focus:outline-hidden focus:ring-3 focus:ring-sky-400/10" placeholder=" ingrese su usuario">
</div>
<div class=" flex flex-col ml-8 mt-8">
    <label class=" text-white font-Outfit text-sm mb-2">Password</label>
    <input type="text" class=" text-sm p-2 w-xs rounded-xl border bg-white/80 border-gray-200 placeholder:text-xs focus:border-sky-300 focus:outline-hidden focus:ring-3 focus:ring-sky-400/10" placeholder=" *********">
</div>
<div class=" flex flex-col ml-8 mt-8 mb-8">
    <button @click="iniciarSession" class=" bg-sky-800 rounded-xl w-xs p-3 font-Outfit text-sm text-white cursor-pointer border border-sky-500 ">Iniciar</button>
</div>

</div>

</div>

</template>
