// ---> Productos.routes.js <--- //
const {RegistrarProducto}= require('../Controller/Productos.Controller')
// --> Importamos Express y creamos el router <--- //
const Express = require('express')
const Rutas = Express.Router()

// ---> Ruta para registrar un nuevo producto <--- //
Rutas.post('/RegistrarProducto', RegistrarProducto)

// --> Exportamos las rutas para usarlas en otros archivos <--- //
module.exports = Rutas