<template>
    <h1>Lista de paises</h1>
<ul>
    <li v-for="country in countries" :key="country.code">{{ country.name }}</li>
</ul>
</template>

<script lang="ts" setup>
import { Ref,ref } from 'vue';
interface IContruies{
    code:string,
    name:string
}
let countries:Ref<Array<IContruies>>=ref([
    {
        code:'es',
        name:'España'
    },
    {
        code:'al',
        name:'Alemania'
    },
    {
        code:'br',
        name:'Brasil'
    }, 
    {
        code:'it',
        name:'Italia'
    }, 
    {
        code:'fr',
        name:'Fracia'
    },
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