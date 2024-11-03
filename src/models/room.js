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
      // Corregido a "belongsTo" y se separan las relaciones
      Room.belongsTo(models.Player, {
        foreignKey: 'player1_id', // Relación para player1
        as: 'player1', // Alias para la relación
      });
      Room.belongsTo(models.Player, {
        foreignKey: 'player2_id', // Relación para player2
        as: 'player2', // Alias para la relación
      });
      Room.hasMany(models.Session, {
        foreignKey: 'room_id',
        as: 'sessions',
      });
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
