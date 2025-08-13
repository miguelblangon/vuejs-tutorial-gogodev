<template>
    <div class="container">
        <!-- mediante el uso de @sayHi que es un evento personalizado disparamos la funcion showAlert de esta manera pasamos informacion del hijo al padre -->
        <PostDetalilComposition  v-for="elm in info" :key="elm.title"     
            :title="elm.title" :content="elm.content"
            @sayHi="showAlert"
        />
    </div>
</template>

<script lang="ts" setup>
import PostDetalilComposition from './PostDetalilComposition.vue';
//Este es el interfaz
interface Post{
    title: string,
    content:string
}
// esta es la información que se parasara a los componentes hijos
let info:Array<Post> =[
    {title:'Post 1',content:'Contenido 1'},
    {title:'Post 2',content:'Contenido 2'},
    {title:'Post 3',content:'Contenido 3'},
    {title:'Post 4',content:'Contenido 4'},
    {title:'Post 5',content:'Contenido 5'},
    {title:'Post 6',content:''},
]
function showAlert(msg:string) {
    alert(msg)
}

</script>

<style scoped>
.container{
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    justify-content: space-around;
}
</style>
