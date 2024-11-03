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
      allowNull: false,
      validate: {
        isAlphanumeric: {
          args: true,
          msg: 'El nombre solo debe contener letras y números'
        },
        len: {
          args: [2, 10],
          msg: 'El nombre debe tener entre 2 y 10 caracteres'
        },
      },
    },
    description: {
      type: DataTypes.STRING,
      validate: {
        isAlphanumeric: {
          args: true,
          msg: "La descripción solo debe contener letras y números."
        },
        len: {
          args: [0, 150],
          msg: "La descripción debe tener entre 0 y 150 caracteres."
        },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isEmail: {
          args: true,
          msg: 'El email debe ser válido'
        },
        len: {
          args: [0, 20],
          msg: 'El email debe tener entre 0 y 20 caracteres'
        },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [6, 20],
          msg: 'La contraseña debe tener entre 6 y 20 caracteres'
        },
      },
    },
    designated_areas: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'Administrator',
  });
  return Administrator;
};