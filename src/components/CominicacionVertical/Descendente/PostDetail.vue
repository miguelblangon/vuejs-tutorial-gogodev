<template>
<div class="post">
<h3>{{ props.title }}</h3>
<p>{{ props.content }}</p>
<button @click="handleClick">Di Hola</button>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
export default defineComponent({
    name:'PostDetail',
    //Las props que sirven para definir la informacion que viene del exterior. 
    props:{
        //el tipo y demas requisitos
        title:{
            type:String, 
            required:true 
        },
        content:{
            type:String , 
            required:false,
            default:'Este post no tiene contenido'
        }
    },
    //Los emits son para la comunicacion vertical ascendente del hijo al padre
    emits:["sayHi"],
    //desde esta funcion se indica que si se van usar props
    setup(props,{emit} ) {
        //Desectructuramos mediante {}, los emit para poder usarlos
        const handleClick= ()=>{
            //usamos el emit como palabra reservada y le indicamos que evento quiere que dispare mediante el primer parametro y mediante el segundo para metro 
            //le indicamos el mensaje puesto que estamos haciendo referencia a la funcion sayHi la cual recibe un parametro msg
            emit("sayHi","hola")
        }
        return {props,handleClick }
    },
})

/**
 * Ciclo de vida del emit:
 * Se añade el emit para su posterior uso en la funcion setup de forma desesctruturada despues
 * se enlaza en el boton para que se dispare ojo a esta funcion dentro del componente no se le esta indicando que muestre un alert, este alert se indica en el
 * componente padre en PostList que es la funcion que esta llamando, puesto que los emiters son para eso son para ejecutar codigo que se dispara desde el hijo en el padre 
 * para poder modificarlo. el padre puede escuchar puesto que se ha añadido un evento personalziado llamado sayHi en la definicion del hijo  
 */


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
