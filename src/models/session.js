'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Session extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Session.belongsTo(models.Room, {
        foreignKey: 'room_id',
        as: 'room',
      });
      Session.hasOne(models.Board, {
        foreignKey: 'session_id',
        as: 'board',
      });
      Session.hasMany(models.Combat, {
        foreignKey: 'session_id',
        as: 'combats',
      });
    }
  }
  Session.init({
    room_id: DataTypes.INTEGER,
    elapsed_time: DataTypes.TIME,
    start_time: DataTypes.TIME,
    end_time: DataTypes.TIME,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Session',
  });
  return Session;
};