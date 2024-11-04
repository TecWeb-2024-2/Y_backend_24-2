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
        len: {
          args: [5, 100],
          msg: 'El nombre debe tener entre 5 y 100 caracteres'
        },
      },
    },
    description: {
      type: DataTypes.STRING,
      validate: {
        len: {
          args: [0, 255],
          msg: "La descripción debe tener entre 0 y 255 caracteres."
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
          args: [0, 80],
          msg: 'El email debe tener entre 0 y 80 caracteres'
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