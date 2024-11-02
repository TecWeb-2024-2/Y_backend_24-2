'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class DefenseSquare extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  DefenseSquare.init({
    board_id: DataTypes.INTEGER,
    row: DataTypes.STRING,
    column: DataTypes.STRING,
    defense_percentage: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'DefenseSquare',
  });
  return DefenseSquare;
};