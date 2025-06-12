<template>
    <h1>La edad es  {{ age }}</h1>
    <h1 v-show="age >= 18" class="mayor">Eres Mayor de edad</h1>
    <h1 v-show="age < 18" class="menor">Eres Menor de edad</h1>
</template>

<script lang="ts" setup>
    let age=18
</script>


<style scoped>
h1{color: blueviolet;}
.mayor{color: green;}
.menor{color:red;}
</style>