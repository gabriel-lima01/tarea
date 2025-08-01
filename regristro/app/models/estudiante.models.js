module.exports = (sequelize, Sequelize) => {
    const Estudiante = sequelize.define("estudiante", {
        id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        nombre: {
            type: Sequelize.STRING,
        },
        carnet: {
            type: Sequelize.STRING,
            unique: true     // Cada carnet debe ser único
        },
        correo: {
            type: Sequelize.STRING,
        }
    });

    return Estudiante;
};