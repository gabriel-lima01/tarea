module.exports = app => {
const prestamos = require("../controllers/prestamo.controller.js");
    const router = require("express").Router();

    // Crear un nuevo Préstamo (asignar libro a estudiante)
    router.post("/", prestamos.create);
    
    // Obtener todos los Préstamos
    router.get("/", prestamos.findAll);
    
    // Obtener Préstamos activos
    router.get("/activos", prestamos.findActivos);
    
    // Obtener un Préstamo por id
    router.get("/:id", prestamos.findOne);
    
    // Registrar devolución de libro
    router.put("/devolver/:id", prestamos.registrarDevolucion);
    
    // Eliminar un Préstamo (solo administrador)
    router.delete("/:id", prestamos.delete);

    app.use('/api/prestamos', router);
};