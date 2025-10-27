// ---> Sirve para conectar con la base de datos SQLite3 <--- //
const SQLite3 = require('sqlite3')
// ---> Sirve para manejar las rutas de los archivos <--- //
const path = require('path')
// ---> Ruta de la base de datos <--- //
// --> 'Ejemplo.db' es el nombre de la base de datos <--- //
const db_ubicacion = path.resolve(__dirname, './Ejemplo.db')
//  ---> Creamos la Base de Datos <--- //
const db = new SQLite3.Database(db_ubicacion, (Error) => {
    // --> Manejamos el error de conexion <--- //
    if (Error) {
        console.log("Error de conexion con la base de datos ❌", Error)
    }
    // --> Si no hay error mostramos el mensaje de conexion exitosa <--- //
    else {
        console.log("Base de datos conectada correctamente ✔")
        // ---> Creamos la tabla Productos si no existe <--- //
        db.run(`
            CREATE TABLE IF NOT EXISTS Productos(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nombre TEXT,
                precio REAL,
                imagen TEXT
            )`), (Error) => {
                // --> Manejamos el error de creacion de la tabla <--- //
                if (Error) {
                    console.log("Error al crear la tabla ❌", Error)
                }
                // --> Si no hay error mostramos el mensaje de tabla creada correctamente <--- //
                else {
                    console.log("Tabla Productos creada correctamente ✅")
                }
            }
    }
})

// ---> Exportamos la base de datos para usarla en otros archivos <--- //
module.exports = db;