'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PlayerPiece extends Model {
    static associate(models) {

      PlayerPiece.belongsTo(models.Player, {
        foreignKey: 'player_id',
        as: 'player',
      });
      
      PlayerPiece.belongsTo(models.Piece, {
        foreignKey: 'piece_id',
        as: 'piece',
      });
    }
  }
  PlayerPiece.init({
    player_id: DataTypes.INTEGER,
    piece_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'PlayerPiece',
  });
  return PlayerPiece;
};