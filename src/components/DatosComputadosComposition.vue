<template>
<div>
    <input type="text" v-model="message">
    <p>Normal: {{ message }}</p>
     <p>Reverse {{ reverse }}</p>
</div>
</template>

<script lang="ts" setup>
import {ref, Ref,computed } from 'vue';

    let message:Ref<string> = ref('')
    const reverse:Ref<string>= computed(()=> message.value.split('').reverse().join(''))

</script>

<style scoped>

</style>
