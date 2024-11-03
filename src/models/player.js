'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Player extends Model {
    static associate(models) {

      Player.hasOne(models.Room, {
        foreignKey: 'player1_id',
        as: 'room1',
        onDelete: 'CASCADE',
      });

      Player.hasOne(models.Room, {
        foreignKey: 'player2_id',
        as: 'room2',
        ondDelete: 'CASCADE',
      });

      Player.hasMany(models.PlayerPiece, {
        foreignKey: 'player_id',
        as: 'playerPieces',
      });
    }
  }

  Player.init({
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
    level: {
      type: DataTypes.INTEGER,
      defaultValue: 0,     // Default value: 0
      allowNull: false,
      validate: {
        isNumeric: {
          args: true,      // will only allow numbers
          msg: 'El nivel debe ser un número'
        },
        min: {
          args: 0,         // only allow values >= 0
          msg: 'El nivel debe ser mayor o igual a 0'
        },
      },
    },
    level_points: {
      type: DataTypes.INTEGER,
      defaultValue: 0,     // Default value: 0
      allowNull: false,
      validate: {
        isNumeric: {
          args: true,      // will only allow numbers
          msg: 'Los puntos de nivel deben ser un número'
        },
        min: {
          args: 0,         // only allow values >= 0
          msg: 'Los puntos de nivel deben ser mayor o igual a 0'
        },
      },
    },
  }, {
    sequelize,
    modelName: 'Player',
  });
  return Player;
};