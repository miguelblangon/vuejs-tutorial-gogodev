<!-- 
Eventos de Inicialización:
-> beforeCreate: En este evento solo se ha creado el componente nada mas.
-> created: Es el evento perfecto para pedir datos al backend o apis de teceros, puesto que los elementos no han sido pintados.(Cargas mas rapidas y eficientes)

Comprobaciones de opciones de 'EL' para el montaje. aqui es cuando sera compilado para el tema del dom.

Eventos de montaje:
-> beforeMount: este evento se ejecuta justo antes de que el elemento sea pintado y visible. En este punto haremos acciones y comprobaciones que nos resulten de interes.
-> mounted: Aqui el componente ya es montado y pintado y tambien es representado en el dom, al montar el componente este es capaz de escuchar los cambios de datos.

Eventos de actualización:
-> beforeUpdate: se ejecuta antes de que la información se ha cambiada en el componente, por lo que el cambio no se ve reflejado.
-> updated: se ejecuta cuando ocurren los cambios, cuando ocurre la reactividad entre componentes y el cambio se ha visto aplicado.
este ciclo se repite de forma indefinida mientras el componente viva dentro de nuesta interfaz.

Eventos desmontar
->beforeUnmounte: se ejecuta justo antes de realizar el desmontar del componente.
->unmounted: se ejecuta justo cuando el elemento es desmontado y por lo tanto es eliminado de la interfaz
-->

<template>
<h3>Hola desde el ciclo de vida</h3>
</template>

<!-- Option API -->
<!-- <script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
   name:'CicloDeVidaComponente',
   data() {return{}},
   methods: {},
   //Listado de eventos 
   created() {
     return console.log('Estoy en el created')
   },
   mounted() {
      return  console.log('Estoy en el mounted')
   },
   updated() {
      return   console.log('Estoy en el updated')
   },
   unmounted() {
      return  console.log('Estoy en el unmounted')
   },

})
</script> -->
<!-- composition API -->
<script lang="ts" setup>
import{ onMounted, onUpdated} from 'vue'
   onMounted(()=>{
    console.info("Hola desde el evento OnMounted")
   })
   onUpdated(() => {
    console.info("Hola desde el evento OnUpadte") 
    // El evento no se ejecuta porque no hay ningun compomemte reactivo que requiera del ciclo de update
   })

</script>

<style scoped>

</style>
