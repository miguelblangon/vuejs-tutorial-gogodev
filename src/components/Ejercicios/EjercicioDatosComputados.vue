<template>
<div>
    <div>Nombre: <input type="text"/></div>
    <div>Precio <input type="number" v-model="precio"/></div>
    <div>Iva <input type="number" v-model="iva"/></div>
    
    
    
    <p>Sin iva {{ precio }}</p>
     <p>con iva: {{ conIva }}</p> 
</div>
</template>

<script lang="ts" setup>
import {ref, Ref,computed } from 'vue';

    let precio:Ref<number> = ref(0)
    let iva:Ref<number> = ref(0)
    const conIva:Ref<number>= computed(()=> ( precio.value * iva.value/100) + precio.value )

</script>

<style scoped>

</style>
