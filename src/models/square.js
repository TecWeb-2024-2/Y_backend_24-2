'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Square extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Square.belongsTo(models.Board, {
        foreignKey: 'board_id',
        as: 'board',
      });
      Square.hasOne(models.SquareStatus, {
        foreignKey: 'square_id',
        as: 'squarestatuses',
      })
      Square.hasMany(models.Piece, {
        foreignKey: 'square_id',
        as: 'pieces',
      });
    }
  }
  Square.init({
    board_id: DataTypes.INTEGER,
    row: DataTypes.STRING,
    column: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Square',
  });
  return Square;
};