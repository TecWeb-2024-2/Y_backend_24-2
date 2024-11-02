'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PieceStatus extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      PieceStatus.belongsTo(models.Piece, {
        foreignKey: 'piece_id',
        as: 'piece',
      });
    }
  }
  PieceStatus.init({
    piece_id: DataTypes.INTEGER,
    deleted: DataTypes.BOOLEAN,
    actual_life: DataTypes.INTEGER,
    actual_defense: DataTypes.INTEGER,
    actual_atack: DataTypes.INTEGER,
    actual_critical_percentage: DataTypes.INTEGER,
    actual_miss_percentage: DataTypes.INTEGER,
    defeated_pieces: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'PieceStatus',
  });
  return PieceStatus;
};