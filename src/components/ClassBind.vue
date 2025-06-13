<!--
v-bind: funcion asociar datos de una etiqueta en el template a nuestro sistema de datos. basicamente es bindear variables a las etiquetas
Estilo: unidireccional.
v-bind se puede acortar dejando solo :class
-->

<template>
    <!-- Ejemplo 1: bindear clases a traves de  datos -->
    <!-- bindeo de class -->
    <p v-if="hastError"  v-bind:class="{'danger':hastError }">Error al enviar el mensaje.</p>
    <p v-if="!hastError"  :class="{'accept':!hastError }">Mensaje enviado satisfactoriamente.</p>
    <!-- Ejemplo de multipe class -->
     <!-- <p  v-bind:class="{
        'Clase':Condicion,
        'Clase1':Condicion1,
        'Clase2':Condicion2,
        'Clase3':Condicion3,
        }">Mensaje enviado satisfactoriamente.</p> -->

<!-- Ejemplo 2: bindear estilos a traves de datos -->
<!-- Ejemplo de bindeo de style -->
  <p   :style="{ 'color':color, backgroundColor:backgroundColor}">Bindeo de estilos</p>
<!-- 
  Hay como dos formas una es pasarle el literal y la otra es usar CamelCase y pasarle el valor.
  La potencia de esto es que se puede declarar una variable en el apartado script y usarla en la deficion del estilo por lo cual esto seria totalmente personalizable
  ya que el estilo puede venir de la bd y cada usuario puede tener guardada una configuracion personalizada completa.
  -->

</template>

<script lang="ts" setup>
    import { Ref, ref } from 'vue';
    let hastError:Ref<boolean>=ref(false);
//    variable para los estilos
    let color:Ref<string>=ref('gold')
    let backgroundColor:Ref<string>=ref('red') 
</script>

<style scoped>
    .danger{ color: red; font-size: x-large; }
    .accept{ color: green; font-size: x-large; }
</style>