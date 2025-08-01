// usamos la función requiere para cargar el modulo db.config.js para traer los parametros preconfigurados de la BD
const dbConfig = require("../config/db.config.js");
// cargamos el modulo sequelize "ORM" para el manejo de las entidades como objetos. 
const Sequelize = require("sequelize");
// creamos una variable sequelize y la inicializamos como un Objeto Sequelize con la informacion de la BD 

const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  dialectOptions:{
     ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle,
    // si utilizamos una BD externa, probablemente nos pida ssl = true, cambios la linea de reject por la que esta comentada
    /* ssl:{ requiere: true}*/
   
  }
});
// creamos un objeto db
const db = {};
// la variable db.Sequelize = modulo importado Sequelize que esta declarado previamente donde se importa el modulo
db.Sequelize = Sequelize;
// se define una variable con la configuracion de sequelize
db.sequelize = sequelize;
// se crea una variable clientes que importa el modelo que esta dentro de la carpeta models/cliente.model.js

// Importamos los modelos de la biblioteca
db.Libro = require("./libro.models.js")(sequelize, Sequelize);
db.Estudiante = require("./estudiante.models.js")(sequelize, Sequelize);
db.Prestamo = require("./prestamo.models.js")(sequelize, Sequelize);
// Relación muchos-a-muchos entre Libro y Estudiante a través de Prestamo
db.Libro.belongsToMany(db.Estudiante, { 
  through: db.Prestamo,
  foreignKey: 'libroId'
});

db.Estudiante.belongsToMany(db.Libro, { 
  through: db.Prestamo,
  foreignKey: 'estudianteId'
});

// Relaciones adicionales para mejor acceso
db.Prestamo.belongsTo(db.Libro, { foreignKey: 'libroId' });
db.Prestamo.belongsTo(db.Estudiante, { foreignKey: 'estudianteId' });
db.Libro.hasMany(db.Prestamo, { foreignKey: 'libroId' });
db.Estudiante.hasMany(db.Prestamo, { foreignKey: 'estudianteId' });

// Exportamos el objeto db con todos los modelos y configuraciones
module.exports = db;