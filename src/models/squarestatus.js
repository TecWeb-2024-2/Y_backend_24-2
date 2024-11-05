'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SquareStatus extends Model {
    static associate(models) {

      SquareStatus.belongsTo(models.Square, {
        foreignKey: 'square_id',
        as: 'square',
      });
    }
  }
  
  SquareStatus.init({
    square_id: DataTypes.INTEGER,
    enabled: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  }, {
    sequelize,
    modelName: 'SquareStatus',
  });
  return SquareStatus;
};