'use strict';
const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Room extends Model {
    
    static associate(models) {
      Room.belongsTo(models.Player, {
        foreignKey: 'player1_id',
        as: 'player1',
      });

      Room.belongsTo(models.Player, {
        foreignKey: 'player2_id',
        as: 'player2',
      });
    
      Room.hasMany(models.Session, {
        foreignKey: 'room_id',
        as: 'sessions',
        onDelete: 'CASCADE',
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
