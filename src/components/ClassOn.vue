
<!-- 
 Ejemplo sencillo de cambio de estilo mediante click de un boton
 Se usa la directiva v-on:click, la cual se puede acortar mediante @click
 
  -->
<template>
<p :style="{ color:arrayColor[0],backgroundColor:arrayColor[1]}">{{ texto }}</p>
<button @click="handleClick">Cambiar estilo</button>
</template>



<script lang="ts" setup>
import { Ref,ref } from 'vue';
// estilo inicial
let texto:Ref<string>=ref('texto sin estilo')
let arrayColor:Ref<Array<string>>= ref (['black','white'])
// Cambio al hacer click
const handleClick=()=>{ 
    texto=ref('El estilo fue cambiado')
    arrayColor.value =  ['gold','black']  
    }
</script>





<style scoped></style>