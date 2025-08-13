<template>
    <div class="post">
        <h3>{{ props.title }}</h3>
        <p>{{ props.content }}</p>
        <input type="text" v-model="message">
        <button @click="handleClick">Di Hola</button>
    </div>
</template>

<script lang="ts" setup>
import { defineProps,defineEmits, ref,Ref } from 'vue';
    const props= defineProps({
        title : String,
        content : String
    })
    const emits = defineEmits(['sayHi'])

    const handleClick= ()=>{
        emits("sayHi",message.value)
    }
let message:Ref<string>=ref("")



</script>

<style scoped>
.post{
    width: 300px;
    height: 200px;
    border-radius: 10px;
    background-color: antiquewhite;
    margin: 10px;
    padding: 10px;
}
</style>
