<!-- La idea es consumir una api externa que devuelva el listado de jsonplaceholder el apartado de posts que es una lista de 100 elementos -->

<template>
 <h1>Listado de Post</h1>
 <ul class="post-list">
    <li v-for="post in posts" :key="post.id"> {{ post.title }}</li>
 </ul>

</template>

<script lang="ts" setup>
import PostService from '@/services/PostService';
import { onMounted } from 'vue';
const service = new PostService()
const posts = service.getPost()

onMounted(async () => { await service.fetchAll()  })


</script>

<style scoped>
.post-list{
   width: 95vw;
   height: 75px;
   padding: 20px;
   list-style-type: none;
}
.post-list li{
   padding: 10px;
   width: 100%;
   border: 1px solid grey;
}

</style>
