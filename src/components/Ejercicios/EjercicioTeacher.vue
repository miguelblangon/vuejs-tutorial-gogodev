<!-- episodio 4 del curso de desarrollo con vue de gogodev  -->
<!-- Ejercicio de formulario para repaso y aplicacion de las directivas vistas hasta el momento, junto con la reactividad de los componentes -->
<!-- funcionamiento: 
 Un formulario con varios campos de texto y dos botones el primer boton agregara las materias al array de materias mientras que 
el segundo agragara la persona y las materias a un array para mostrarlo despues. 
La muestra se hace mediante una tabla, pero he preferido en hacerlo en un simple div ya que es lo mismo. 
-->
<template>
<div>
    <label>Nombre</label>
    <input type="text" v-model="teacher.teacherName">
</div>
<div>
    <label>Apellidos</label>
    <input type="text" v-model="teacher.surname">
</div>
<div>
    <label>DNI/NIE</label>
    <input type="text" v-model="teacher.dni">
</div>
<div>
    <label>Materias</label>
    <input type="text" v-model="subjetc"> <button @click="handleSubjects()">Agregar</button>
</div>
<div>
    <input type="checkbox" v-model="teacher.doc"> Documentacion entregada <button @click="handleTeachers()">Agregar</button>
</div>
<div>
    Materias:
    <ul>
        <li  v-for="(subjetc , index) in teacher.subjetcs" :key="index">{{ subjetc }}</li>
    </ul>
</div>
<div>
    <h3>Listado de profesores</h3>
    <ul>
        <li v-for="(teacher, index) in teachers" :key="index"> {{ teacher.teacherName+' '+ teacher.surname+' '+teacher.dni+' Documentacion:'+(teacher.doc?'Si':'No' )  }}</li>
    </ul>
</div>
</template>

<script lang="ts" setup>
import { Ref,ref } from 'vue';
interface Iteacher{
    teacherName:string,
    surname:string,
    dni:string,
    subjetcs:Array<string>,
    doc:boolean
}
let teacher:Ref<Iteacher> = ref({
    teacherName:'',
    surname:'',
    dni:'',
    subjetcs:[],
    doc:false
})
let subjetc:Ref<string>=ref('')
let teachers:Ref<Array<Iteacher>> = ref([]) 



const handleSubjects=()=>{
    teacher.value.subjetcs.push(subjetc.value)
    subjetc=ref('')
}    
const handleTeachers=()=>{
   
    teachers.value.push({
        teacherName:teacher.value.teacherName,
        surname:teacher.value.surname,
        dni:teacher.value.dni,
        subjetcs:teacher.value.subjetcs,
        doc:teacher.value.doc
    })
      
    teacher.value.teacherName = ''
    teacher.value.surname = ''
    teacher.value.dni = ''
     teacher.value.subjetcs=[]
    teacher.value.doc = false

}



</script>

<style scoped>

</style>
