<template>
<div class="relative ">
<transition name="slide">
<div  class="fixed top-0 left-0  min-h-screen w-42 bg-gray-900 z-50  transition-transform durantion-300">

<div class="flex items-center justify-between px-6 mt-10 mb-15 ">
 <span class=" font-inter text-md text-gray-200">
        Taller Mecanico
 </span>    
          
</div>
<ul class="mt-5 space-y-4 px-6">
        <li>
                <router-link to="#">
                        <div class=" flex flex-row items-center">
                            <span class="cursor-pointer p-2 rounded-md transition-colors "><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#fff" d="m21.743 12.331l-9-10c-.379-.422-1.107-.422-1.486 0l-9 10a1 1 0 0 0-.17 1.076c.16.361.518.593.913.593h2v7a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-4h4v4a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-7h2a.998.998 0 0 0 .743-1.669"/></svg></span>
                            <p class=" text-white font-Nunito text-xs">Dashboard</p>
                        </div>
                </router-link>
        </li>
        <li>
                <router-link to="/repuestos" >
                    <div class=" flex flex-row items-center">
                        <span class=" cursor-pointer p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 17 16"><defs><path id="IconifyId19f38e2ed1f909ba62" d="M6.514 1.607C6.319 2.141 5.934 3 5.934 3h3.092V.957H7.544c-.28 0-.843.131-1.03.65m5.932-.64H9.968V3h4.086l-.484-1.447s-.41-.586-1.124-.586"/></defs><g fill="none" fill-rule="evenodd" transform="translate(1 4)"><circle cx="12.49" cy="6.49" r="1.49" fill="#ffffff"/><circle cx="3.49" cy="6.49" r="1.49" fill="#ffffff"/><use href="#IconifyId19f38e2ed1f909ba62"/><use href="#IconifyId19f38e2ed1f909ba62"/><path fill="#ffffff" d="M16 4.836c0-.597-.078-1.137-.753-1.524l-.585-1.974C14.662.947 13.747 0 12.618 0H7.339C6.21 0 5.296 1.088 5.296 1.338L4.432 3l-.781.107C1.633 3.107.583 4.334.583 5.515L.024 6.984h1.007a2.5 2.5 0 0 1-.056-.518a2.51 2.51 0 0 1 2.519-2.498a2.51 2.51 0 0 1 2.518 2.498q-.001.267-.056.518h4.074a2.5 2.5 0 0 1-.056-.518a2.51 2.51 0 0 1 2.519-2.498a2.51 2.51 0 0 1 2.519 2.498q-.001.267-.056.518H16zM9.025 3H5.933s.385-.858.58-1.393c.188-.52.751-.65 1.03-.65h1.482zm.944 0V.967h2.478c.714 0 1.124.586 1.124.586L14.055 3z"/></g></svg></span>
                        <p class=" text-white font-Nunito text-xs">Repuestos</p>
                    </div>
                        
                </router-link>
        </li>
        <li>
                <router-link to="/cotizaciones" class="text-white font-Outfit  transition">
                        <div class=" flex flex-row items-center">
                            <span class=" cursor-pointer p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 48 48"><path fill="#fff" fill-rule="evenodd" d="M24.039 6c-4.517 0-8.632 1.492-11.067 2.711q-.33.165-.616.322c-.378.206-.7.398-.956.567l2.77 4.078l1.304.519c5.096 2.571 11.93 2.571 17.027 0l1.48-.768L36.6 9.6a16 16 0 0 0-1.689-.957C32.488 7.437 28.471 6 24.04 6m-6.442 4.616a25 25 0 0 1-2.901-.728C16.978 8.875 20.377 7.8 24.04 7.8c2.537 0 4.936.516 6.92 1.17c-2.325.327-4.806.882-7.17 1.565c-1.86.538-4.034.48-6.192.081m15.96 5.064l-.246.124c-5.606 2.828-13.042 2.828-18.648 0l-.233-.118C6.008 24.927-.422 41.997 24.039 41.997S41.913 24.61 33.557 15.68M23 24a2 2 0 1 0 0 4zm2-2v-1h-2v1a4 4 0 0 0 0 8v4c-.87 0-1.611-.555-1.887-1.333a1 1 0 1 0-1.885.666A4 4 0 0 0 23 36v1h2v-1a4 4 0 0 0 0-8v-4c.87 0 1.611.555 1.887 1.333a1 1 0 1 0 1.885-.666A4 4 0 0 0 25 22m0 8v4a2 2 0 1 0 0-4" clip-rule="evenodd"/></svg></span>
                            <p class="text-white font-Nunito text-xs">Cotizaciones</p>
                        </div>
                        
                </router-link>
        </li>
        <li>
                <router-link to="/planCuentas" class="text-white font-Outfit  transition">
                        <div class=" flex flex-row items-center">
                            <span class=" cursor-pointer p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 2048 2048"><path fill="#ffffff" d="M1792 1280h256v768H1024v-768h256v-256h512zm-384 0h256v-128h-256zm512 384h-128v128h-128v-128h-256v128h-128v-128h-128v256h768zm-768-256v128h768v-128zM896 896q0 93-41 174t-117 136q45 23 85 53t73 67v338q0-79-30-149t-82-122t-123-83t-149-30q-80 0-149 30t-122 82t-83 123t-30 149H0q0-73 20-141t57-129t91-108t118-81q-75-54-116-135t-42-174q0-79 30-149t82-122t122-83t150-30q72 0 137 25t119 74q32-29 71-51q-34-35-52-81t-19-95q0-53 20-99t55-82t81-55t100-20q53 0 99 20t82 55t55 81t20 100q0 49-18 95t-53 81q83 46 135 124q52-78 135-124q-34-35-52-81t-19-95q0-53 20-99t55-82t81-55t100-20q53 0 99 20t82 55t55 81t20 100q0 49-18 95t-53 81q46 25 83 61t62 79t40 94t14 102h-128q0-53-20-99t-55-82t-81-55t-100-20q-53 0-99 20t-82 55t-55 81t-20 100h-128q0-53-20-99t-55-82t-81-55t-100-20q-49 0-95 18t-81 53q24 42 36 89t12 96m768-640q-27 0-50 10t-40 27t-28 41t-10 50q0 27 10 50t27 40t41 28t50 10q27 0 50-10t40-27t28-41t10-50q0-27-10-50t-27-40t-41-28t-50-10m-640 0q-27 0-50 10t-40 27t-28 41t-10 50q0 27 10 50t27 40t41 28t50 10q27 0 50-10t40-27t28-41t10-50q0-27-10-50t-27-40t-41-28t-50-10m-512 896q53 0 99-20t82-55t55-81t20-100q0-53-20-99t-55-82t-81-55t-100-20q-53 0-99 20t-82 55t-55 81t-20 100q0 53 20 99t55 82t81 55t100 20"/></svg></span>
                            <p class="text-white font-Nunito text-xs">Empleados</p>
                        </div>
                        
                </router-link>
        </li>
        <li>
                <router-link to="/servicios" class="text-white font-Outfit  transition">
                        <div class=" flex flex-row items-center">
                            <span class=" cursor-pointer p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="#ffffff" stroke-width="2" d="M6 9a3 3 0 1 0 0-6a3 3 0 0 0 0 6Zm0-6V0m0 12V9M0 6h3m6 0h3M2 2l2 2m4 4l2 2m0-8L8 4M4 8l-2 2m16 2a3 3 0 1 0 0-6a3 3 0 0 0 0 6Zm0-6V3m0 12v-3m-6-3h3m6 0h3M14 5l2 2m4 4l2 2m0-8l-2 2m-4 4l-2 2m-5 8a3 3 0 1 0 0-6a3 3 0 0 0 0 6Zm0-6v-3m0 12v-3m-6-3h3m6 0h3M5 14l2 2m4 4l2 2m0-8l-2 2m-4 4l-2 2"/></svg></span>
                            <p class="text-white font-Nunito text-xs">Servicios</p>
                        </div>
                        
                </router-link>
        </li>
        <li>
                <router-link to="/cajas" class="text-white font-Outfit  transition">
                        <div class=" flex flex-row items-center">
                            <span class=" cursor-pointer p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 256 256"><path fill="#ffffff" d="m239.76 158.06l-22.48-89.94A16 16 0 0 0 201.75 56H136V40a16 16 0 0 0-16-16H80a16 16 0 0 0-16 16v16h-9.75a16 16 0 0 0-15.53 12.12l-22.48 89.94A8 8 0 0 0 16 160v32a16 16 0 0 0 16 16h192a16 16 0 0 0 16-16v-32a8 8 0 0 0-.24-1.94M168 88h16a8 8 0 0 1 0 16h-16a8 8 0 0 1 0-16m0 32h16a8 8 0 0 1 0 16h-16a8 8 0 0 1 0-16m-32-32a8 8 0 0 1 0 16h-16a8 8 0 0 1 0-16Zm8 40a8 8 0 0 1-8 8h-16a8 8 0 0 1 0-16h16a8 8 0 0 1 8 8M80 40h40v16H80Zm-8 48h16a8 8 0 0 1 0 16H72a8 8 0 0 1 0-16m0 32h16a8 8 0 0 1 0 16H72a8 8 0 0 1 0-16m152 72H32v-24h192Z"/></svg></span>
                            <p class="text-white font-Nunito text-xs">Caja</p>
                        </div>
                        
                </router-link>
        </li>
        <li>
                <router-link to="/perfilEmpresa" class="text-white font-Outfit  transition">
                        <div class=" flex flex-row items-center">
                            <span class=" cursor-pointer p-2 rounded-md"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 16 16"><path fill="#fff" d="M13.5 0h-12C.675 0 0 .675 0 1.5v13c0 .825.675 1.5 1.5 1.5h12c.825 0 1.5-.675 1.5-1.5v-13c0-.825-.675-1.5-1.5-1.5M13 14H2V2h11zM4 9h7v1H4zm0 2h7v1H4zm1-6.5a1.5 1.5 0 1 1 3.001.001A1.5 1.5 0 0 1 5 4.5M7.5 6h-2C4.675 6 4 6.45 4 7v1h5V7c0-.55-.675-1-1.5-1"/></svg></span>
                            <p class="text-white font-Nunito text-xs">Perfil empresa</p>
                        </div>
                        
                </router-link>
        </li>                                
</ul>

</div>
</transition>
<div  class=" flex flex-row min-h-screen bg-gray-100 transition-colors duration-300">
      <slot />
</div>
</div>    
</template>