<template>
<div>
    <div><label v-boostrap-size:lg>Nombre: </label>  <input type="text"/></div>
    <div><label v-boostrap-size:md>Precio </label>  <input type="number" v-model="precio"/></div>
    <div><label v-custom-font.xxl.blue>Iva </label>  <input type="number" v-model="iva"/></div>
    
    
    
    <p v-font-size>Sin iva {{ precio }}</p>
     <p v-custom-size="100">con iva: {{ conIva }}</p> 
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
