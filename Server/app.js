// ---> Sirve para crear el servidor web <--- //
const Express = require('express');
// ---> App sirve como instancia de la aplicacion Express <--- //
const App = Express();

// --> Configuracion de variables de entorno <--- //
require('dotenv').config()
// --> Definimos el puerto del servidor <--- //
const PORT= process.env.PORT || 5000

// --> Cors para permitir solicitudes desde otros dominios <--- //
const cors= require('cors');
App.use(cors());
// --> Middleware para parsear el cuerpo de las solicitudes como JSON <--- //
App.use(Express.json());


// ---> Importamos las rutas de productos <--- //
const ProductosRutas = require('./src/Router/Productos.routes')
// --> Usamos las rutas de productos en la aplicacion <--- //
App.use('/api', ProductosRutas);

// --> Iniciamos el servidor en el puerto definido <--- //
App.listen(PORT, ()=>{
    // --> Mostramos un mensaje en la consola indicando que el servidor esta corriendo <--- //
    console.log(`🚀 http://localhost:${PORT}`);
})