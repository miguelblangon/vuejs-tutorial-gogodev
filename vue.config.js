const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  css:{
    loaderOptions:{
      sass:{
        //arroba en las rutas es un alias que indica la carpeta src
        //En el tutorial usa import que es mas facil de manejar por que es solo llegar e importar el archivo pero en versiones desaparece asi que mejor usar '@use'
        // esto como se usa pues como los namespaces le pones delante el archivo al que pertenece dicha variable
        additionalData:`
        @use "@/scss/_variables.scss" as style;
        `
      }
    }
  }
})
