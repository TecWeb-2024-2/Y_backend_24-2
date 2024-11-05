'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Square extends Model {
    static associate(models) {

      Square.belongsTo(models.Board, {
        foreignKey: 'board_id',
        as: 'board',
      });

      Square.hasOne(models.SquareStatus, {
        foreignKey: 'square_id',
        as: 'squareStatus',
        onDelete: 'CASCADE',
      })

      Square.hasOne(models.Piece, {
        foreignKey: 'square_id',
        as: 'piece',
        onDelete: 'CASCADE',
      });
    }
  }

  Square.init({
    board_id: DataTypes.INTEGER,
    row: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'La fila debe ser un número entero.'
        },
        min: {
          args: 1,
          msg: 'La fila debe ser al menos 1.'
        },
        max: {
          args: 8,
          msg: 'La fila debe ser como máximo 8.'
        },
      },
    },
    column: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']],
          msg: 'La columna debe ser una letra entre a y h.'
        },
        len: {
          args: [1, 1],
          msg: 'La columna debe tener exactamente 1 carácter.'
        },
      },
    },
  }, {
    sequelize,
    modelName: 'Square',
  });
  return Square;
};