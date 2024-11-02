'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SquareStatus extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      SquareStatus.belongsTo(models.Square, {
        foreignKey: 'square_id',
        as: 'square',
      });
    }
  }
  SquareStatus.init({
    square_id: DataTypes.INTEGER,
    enabled: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'SquareStatus',
  });
  return SquareStatus;
};