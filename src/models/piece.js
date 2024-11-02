'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Piece extends Model {
    static associate(models) {
      Piece.belongsTo(models.Square, {
        foreignKey: 'square_id',
        as: 'square',
      });
      Piece.hasOne(models.PlayerPiece, {
        foreignKey: 'piece_id',
        as: 'playerpieces',
      });
      Piece.hasOne(models.PieceStatus, {
        foreignKey: 'piece_id',
        as: 'piecestatus',
      });
      Piece.hasMany(models.Combat, {
        foreignKey: 'piece1_id',
        foreignKey: 'piece2_id',
        as: 'combats',
      });
      Piece.hasMany(models.Skill, {
        foreignKey: 'piece_id',
        as: 'skills',
      })
    }
  }
  Piece.init({
    square_id: DataTypes.INTEGER,
    name: DataTypes.STRING,
    life: DataTypes.INTEGER,
    atack: DataTypes.INTEGER,
    defense: DataTypes.INTEGER,
    critical_percentage: DataTypes.INTEGER,
    miss_percentage: DataTypes.INTEGER,
    movement_range: DataTypes.INTEGER,
    atack_range: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Piece',
  });
  return Piece;
};