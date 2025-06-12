<template>
    <h1>Lista de paises</h1>
<ul>
    <li v-for="(country,index) in countries" :key="index">{{ country }}</li>
</ul>
</template>

<script lang="ts" setup>
import { Ref,ref } from 'vue';
let countries:Ref<Array<string>>=ref([
    'España','Alemania','Brasil','Italia','Fracia'
])


</script>

<style scoped>
li{font-size: xxx-large;}
li:nth-child(1) { color: red; }
li:nth-child(2) { color: blue; }
li:nth-child(3) { color: green; }
li:nth-child(4) { color: darkblue; }
li:nth-child(5) { color: goldenrod; }
</style>