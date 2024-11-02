'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Player extends Model {
    static associate(models) {
      Player.hasOne(models.Room, {
        foreignKey: 'player1_id',
        foreignKey: 'player2_id',
        as: 'rooms',
      });
      Player.hasMany(models.PlayerPiece, {
        foreignKey: 'player_id',
        as: 'playerpieces',
      });
    }
  }
  Player.init({
    name: DataTypes.STRING,
    description: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING,
    level: DataTypes.INTEGER,
    level_points: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Player',
  });
  return Player;
};