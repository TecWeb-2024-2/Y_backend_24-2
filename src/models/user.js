'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Define associations here
    }
  }

  User.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [2, 150],
          msg: 'El nombre debe tener entre 2 y 150 caracteres'
        },
      },
    },
    description: {
      type: DataTypes.STRING,
      validate: {
        len: {
          args: [0, 255],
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
          args: [0, 150],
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
  }, {
    sequelize,
    modelName: 'User',
  });

  return User;
};
