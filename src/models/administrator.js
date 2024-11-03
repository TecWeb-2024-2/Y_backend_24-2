'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Administrator extends Model {
    static associate(models) {
    }
  }

  Administrator.init({
    name: {
      type: DataTypes.STRING,
      validate: {
        isAlphanumeric: {
          args: true,         // will only allow alphanumeric characters, so "_abc" will fail
          msg: 'El nombre debe ser alfanumérico'
        },
        len: {
          args: [2,10],       // only allow values with length between 2 and 10
          msg: 'El nombre debe tener entre 2 y 10 caracteres'
        },
        notNull: {
          args: true,        // won't allow null
          msg: 'El nombre es requerido'
        }
      },
    },
    description: {
      type: DataTypes.STRING,
      validate: {
        isAlphanumeric: {
          args: true,        // will only allow alphanumeric characters, so "_abc" will fail
          msg: "La descripción solo debe contener letras y números."
        },
        len: {
          args: [0, 150],    // only allow values with length between 0 and 150
          msg: "La descripción debe de ser de 0 a 150 carácteres."
        },
      },
    },    
    email: {
      type: DataTypes.STRING,
      validate: {
        notNull: {
          args: true,       // won't allow null
          msg: 'El email es requerido'
        },
        isEmail: {
          args: true,       // checks for email format (foo@bar.com)
          msg: 'El email debe ser válido'
        },
        len: {
          args: [0,20],     // only allow values with length between 0 and 10
          msg: 'El email debe tener entre 0 y 20 caracteres'
        },
      },
    },    
    password: {
      type: DataTypes.STRING,
      validate: {
        notNull: {
          args: true,      // won't allow null
          msg: 'La contraseña es requerida'
        },
        len: {
          args: [6,20],    // only allow values with length between 8 and 20
          msg: 'La contraseña debe tener entre 6 y 20 caracteres'
        },
      },
    },
    designated_areas: {
      type: DataTypes.STRING,
      validate: {
        notNull: {
          args: true,      // won't allow null
          msg: 'Las áreas designadas son requeridas'
        },
      },
    },
  }, {
    sequelize,
    modelName: 'Administrator',
  });
  return Administrator;
};