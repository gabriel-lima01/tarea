// Archivo: app/models/Prestamo.js
module.exports = (sequelize, Sequelize) => {
    const Prestamo = sequelize.define("prestamo", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        libroId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'libros',  // Nombre de la tabla (no del modelo)
                key: 'id'
            }
        },
        estudianteId: {
            type: Sequelize.INTEGER,
            
        },
        fechaPrestamo: {
            type: Sequelize.DATE,   },
        fechaDevolucion: {
            type: Sequelize.DATE,
            allowNull: true  // Nullable como solicitaste
        }
    });

    return Prestamo;
};