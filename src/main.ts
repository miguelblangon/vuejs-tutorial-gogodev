import { createApp } from 'vue'
import App from './App.vue'
//esto seria para poner a disposicion el framework de boostrap y poder usar sus clases como tal
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap"

/**
 * Comandos para instalar bootstrap: 
 * npm install --save bootstrap
 * npm install --save @popperjs/core
 */


const app= createApp(App)
//directivas personalizadas
// app.directive('font-size',{
//     beforeMount:(el, binding)=> {
//         //el parametro el => es el elemento en cuestion al que va a afectar, binding son los datos que recibimos 
//         el.style.fontSize="70px"

//     }
// })
// //pasandole un un valor
// app.directive('custom-size',{
//     beforeMount:(el, binding)=> {
//         //el parametro el => es el elemento en cuestion al que va a afectar, binding son los datos que recibimos 
//         el.style.fontSize= binding.value+"px"

//     }
// })
// //pasandole un parametro
// app.directive('boostrap-size',{
//     beforeMount:(el, binding)=> {
//         //el parametro el => es el elemento en cuestion al que va a afectar, binding son los datos que recibimos 
//         let size=18
//         switch (binding.arg) {
//             case 'sm':
//                 size=10
//             break;
//             case 'md':
//                 size=25
//             break;
//             case 'lg':
//                 size=35
//             break;
//             case 'xl':
//                 size=45
//             break;
//             case 'xxl':
//                 size=55
//             break;
//             case 'xxxl':
//                 size=72
//             break;
//         }
//         el.style.fontSize= size+"px"

//     }
// })
// //pasandole un un valor
// app.directive('custom-font',{
//     beforeMount:(el, binding)=> {
//         //Parte del tamaño de la funte
//         if (binding.modifiers.sm) {
//             el.style.fontSize= 10+"px"    
//         }else if (binding.modifiers.lg) {
//             el.style.fontSize= 25+"px"
//         }else if (binding.modifiers.xxl) {
//             el.style.fontSize= 72+"px"
//         }
//         //Parte del color de la letra
//         if (binding.modifiers.red) {
//             el.style.color='red'    
//         }else if (binding.modifiers.green) {
//             el.style.color='green'
//         }else if (binding.modifiers.blue) {
//             el.style.color='blue'
//         }
//     }
//})

app.mount('#app')
