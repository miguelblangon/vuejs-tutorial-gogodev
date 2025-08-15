<template>
<div>
    <input type="text" v-model="message">
    <p>Normal: {{ message }}</p>
     <p>Reverse {{ reverse }}</p>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
    name:'DatosComputadosOptions',
    data(){return{message:'' } },
    computed:{
        reverse():string{
            return this.message.split('').reverse().join('')
        }
    }
})
</script>

<style scoped>

</style>
