<!-- introduccion al v-model para ver como bindear bidireccionalmente los datos con los inputs -->
<template>
<form >
    <input type="text" v-model="modelText">
    <div><p>Aceptar los terminos y condiciones</p> <input type="checkbox" v-model="modelCheck"> </div> 
    <div> 
        <select v-model="modelSelect">
            <option value="spain">spain</option>
            <option value="france">france</option>
            <option value="uk">uk</option>
        </select>
    </div>
</form>
<h3>{{ modelText }}</h3>
</template>

<script lang="ts" setup>
import { Ref, ref } from 'vue';
let modelText:Ref<string>=ref('')
let modelCheck:Ref<boolean>=ref(true)
let modelSelect:Ref<string>=ref('france') 
/* punto importante si no estuviese el value dentro del option tambien se optiene el valor debido a que detecta el contenido del option */
</script>

<style scoped>
</style>