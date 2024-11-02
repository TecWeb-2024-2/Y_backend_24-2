'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Room extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Room.belongTo(models.Player, {
        foreignKey: 'player1_id',
        foreignKey: 'player2_id',
        as: 'player',
      });
      Room.hasMany(models.Session, {
        foreignKey: 'room_id',
        as: 'sessions',
      })
    }
  }
  Room.init({
    player1_id: DataTypes.INTEGER,
    player2_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Room',
  });
  return Room;
};