# Registro de Productos - API

Este proyecto implementa un sistema simple para registrar productos en una base de datos SQLite y probar el funcionamiento del registro mediante Postman.

## Estructura del proyecto
```
REGISTRO/
├─ Server/
├─ Media/
├─ node_modules/
├─ src/
│  ├─ Controller/
│  │  └─ Productos.Controller.js
│  ├─ DataBase/
│  │  ├─ db.js
│  │  └─ Ejemplo.db
│  ├─ Router/
│  │  └─ Productos.router.js
│  └─ Utils/
├─ .env
├─ .gitignore
├─ app.js
├─ package.json
├─ package-lock.json
└─ Readme.md

```

## Descripción de carpetas importantes:

- Controller: Contiene la lógica de manejo de productos.

- DataBase: Configuración de la base de datos SQLite.

- Router: Define las rutas para los endpoints.

- Utils: Funciones auxiliares.


### Instalar dependencias:
```shell
    npm install
```

### Iniciar el Servidor:
```shell
    npm run server
```
