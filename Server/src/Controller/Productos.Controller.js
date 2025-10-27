// ---> db sirve para conectar con la base de datos
const db = require('../DataBase/db')

// ---> RegistrarProducto sirve para registrar un nuevo producto en la base de datos <--- //
const RegistrarProducto = async (req, res) => {
    // --> Obtenemos los datos del producto desde el cuerpo de la solicitud <--- //
    const { nombre, precio, imagen } = req.body
    // --> TRY Para manejar errores <--- //
    try {
        // --> Validamos que los datos obligatorios esten presentes <--- //
        if (!nombre || !precio || !imagen) {
            return res.status(400).json({ mensaje: "Faltan datos obligatorios ⚠" })
        }
        // --> Verificamos si el producto ya existe en la base de datos <--- //
        query = 'SELECT * FROM Productos WHERE nombre = ?'
        // --> Ejecutamos la consulta para buscar el producto <--- //
        db.get(query, [nombre], (Error, fila) => {
            // --> Manejamos el error de la consulta <--- //
            if (Error) {
                console.log("Error al buscar el producto ❌", Error)
                return res.status(500).json({ mensaje: "Error al buscar el producto" })
            }
            // --> Si el producto ya existe, retornamos un mensaje de error <--- //
            if (fila) {
                return res.status(400).json({ mensaje: "El producto ya existe ⚠" })
            }
        });
        // --> Si el producto no existe, lo registramos en la base de datos <--- //
        query2 = 'INSERT INTO Productos (nombre, precio, imagen) VALUES (?,?,?)'
        // --> Ejecutamos la consulta para insertar el nuevo producto <--- //
        db.run(query2, [nombre, precio, imagen], (Error) => {
            // --> Manejamos el error de la insercion <--- //
            if (Error) {
                console.log("Error al registrar el producto ❌", Error)
                return res.status(500).json({ mensaje: "Error al registrar el producto" })
            }
            // --> Si no hay error, retornamos un mensaje de exito <--- //
            else {
                return res.status(200).json({ mensaje: "Producto registrado correctamente ✅" })
            }
        });
    }
    // --> CATCH Para manejar errores <--- //
    catch (error) {
        // --> Mostramos el error en la consola <--- //
        console.log('El Error esta en : ',error)
    }
}

// --> Exportamos la funcion RegistrarProducto para usarla en otros archivos <--- //
module.exports = {RegistrarProducto}