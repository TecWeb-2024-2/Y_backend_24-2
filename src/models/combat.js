'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Combat extends Model {
    static associate(models) {
      Combat.belongsTo(models.Session, {
        foreignKey: 'session_id',
        as: 'session',
      });
      Combat.belongsTo(models.Piece, {
        foreignKey: 'piece1_id',
        foreignKey: 'piece2_id',
        as: 'piece',
      })
    }
  }
  Combat.init({
    session_id: DataTypes.INTEGER,
    piece1_id: DataTypes.INTEGER,
    piece2_id: DataTypes.INTEGER,
    winner: DataTypes.INTEGER,
    time_limit: DataTypes.TIME
  }, {
    sequelize,
    modelName: 'Combat',
  });
  return Combat;
};