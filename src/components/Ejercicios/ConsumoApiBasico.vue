<!-- La idea es consumir una api externa que devuelva el listado de jsonplaceholder el apartado de posts que es una lista de 100 elementos -->
<template>
 <h1>Listado de Post</h1>
 <ul class="post-list">
    <li v-for="post in posts" :key="post.id"> {{ post.title }}</li>
 </ul>
 <!-- boton de prueba para saber si bootstrap funciona bien -->
<button class="btn btn-warning">Hola</button>
</template>

<script lang="ts" setup>
import PostService from '@/services/PostService';
import { onMounted } from 'vue';
const service = new PostService()
const posts = service.getPost()

onMounted(async () => { await service.fetchAll()  })


</script>
<!-- se añade lang="scss" para indicar que estas usando el preprocesador de sass para el uso de variables y reglas avanzadas de css -->
<style scoped lang="scss">

.post-list{
   width: 95vw;
   height: 75px;
   padding: 20px;
   list-style-type: none;
   
   li{
      padding: 10px;
      width: 100%;
      border: 1px solid grey;
      color: style.$red;
   }
   li:hover{
      background-color: darken(#000000, 10%);
   }
  
}


</style>
