module.exports = app => {
const libros = require("../controllers/libro.controller.js");    const router = require("express").Router();

    // Crear un nuevo Libro
    router.post("/", libros.create);
    
    // Obtener todos los Libros
    router.get("/", libros.findAll);
    
    // Obtener todos los Libros disponibles
    router.get("/disponibles", libros.findAllDisponibles);
    
    // Obtener un Libro por id
    router.get("/:id", libros.findOne);
    
    // Actualizar un Libro por id
    router.put("/:id", libros.update);
    
    // Eliminar un Libro por id
    router.delete("/:id", libros.delete);

    app.use('/api/libros', router);
};