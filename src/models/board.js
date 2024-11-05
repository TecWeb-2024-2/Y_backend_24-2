'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Board extends Model {
    static associate(models) {

      Board.belongsTo(models.Session, {
        foreignKey: 'session_id',
        as: 'session',
      });

      Board.hasMany(models.Square, {
        foreignKey: 'board_id',
        as: 'squares',
        onDelete: 'CASCADE',
      });
    }
  }
  
  Board.init({
    session_id: DataTypes.INTEGER,
    pieces_amount: {
      type: DataTypes.INTEGER,
      defaultValue: 32,
      validate: {
        isNumeric: {
          args: true,    // will only allow numbers
          msg: 'La cantidad de piezas debe ser un número',
        },
        isGreaterThanMin(value) {
          if (value < 0) {
            throw new Error('La cantidad de piezas no puede ser menor a 0');
          }
        },
        isLesserThanMax(value) {
          if (value > 32) {
            throw new Error('La cantidad de piezas no puede ser mayor a 32');
          }
        },
      },
    },
  }, {
    sequelize,
    modelName: 'Board',
  });
  return Board;
};