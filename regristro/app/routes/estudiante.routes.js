module.exports = app => {
const estudiantes = require("../controllers/estudiante.controller.js");    const router = require("express").Router();

    // Crear un nuevo Estudiante
    router.post("/", estudiantes.create);
    
    // Obtener todos los Estudiantes
    router.get("/", estudiantes.findAll);
    
    // Obtener un Estudiante por id
    router.get("/:id", estudiantes.findOne);
    
    // Actualizar un Estudiante por id
    router.put("/:id", estudiantes.update);
    
    // Eliminar un Estudiante por id
    router.delete("/:id", estudiantes.delete);

    app.use('/api/estudiantes', router);
};