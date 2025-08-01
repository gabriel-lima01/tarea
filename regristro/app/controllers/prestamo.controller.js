const db = require("../models");
const Prestamo = db.Prestamo;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
    if (!req.body.libroId || !req.body.estudianteId) {
        res.status(400).send({
            message: "El ID del libro y del estudiante son requeridos!"
        });
        return;
    }

    const prestamo = {
        libroId: req.body.libroId,
        estudianteId: req.body.estudianteId,
        fechaPrestamo: req.body.fechaPrestamo ? req.body.fechaPrestamo : new Date(),
        fechaDevolucion: req.body.fechaDevolucion ? req.body.fechaDevolucion : null
    };

    Prestamo.create(prestamo)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al crear el préstamo."
            });
        });
};

exports.findAll = (req, res) => {
    Prestamo.findAll()
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al recuperar los préstamos."
            });
        });
};

exports.findActivos = (req, res) => {
    Prestamo.findAll({ where: { fechaDevolucion: null } })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al recuperar los préstamos activos."
            });
        });
};

exports.findOne = (req, res) => {
    const id = req.params.id;

    Prestamo.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar el préstamo con id=" + id
            });
        });
};

exports.registrarDevolucion = (req, res) => {
    const id = req.params.id;

    Prestamo.update(
        { fechaDevolucion: new Date() },
        { where: { id: id } }
    )
    .then(num => {
        if (num == 1) {
            res.send({
                message: "Devolución registrada correctamente."
            });
        } else {
            res.send({
                message: `No se pudo registrar la devolución del préstamo con id=${id}. Quizá no se encontró!`
            });
        }
    })
    .catch(err => {
        res.status(500).send({
            message: "Error al registrar devolución con id=" + id
        });
    });
};

exports.delete = (req, res) => {
    const id = req.params.id;

    Prestamo.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Préstamo eliminado correctamente!"
                });
            } else {
                res.send({
                    message:` No se pudo eliminar el préstamo con id=${id}. Quizá no se encontró!`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar el préstamo con id=" + id
            });
        });
};