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
      });
    }
  }
  Board.init({
    session_id: DataTypes.INTEGER,
    pieces_amount: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Board',
  });
  return Board;
};