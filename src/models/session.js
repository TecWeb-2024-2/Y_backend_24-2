'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Session extends Model {
    static associate(models) {

      Session.belongsTo(models.Room, {
        foreignKey: 'room_id',
        as: 'room',
      });
      
      Session.hasOne(models.Board, {
        foreignKey: 'session_id',
        as: 'board',
        onDelete: 'CASCADE',
      });

      Session.hasMany(models.Combat, {
        foreignKey: 'session_id',
        as: 'combats',
        onDelete: 'CASCADE',
      });
    }
  }
  
  Session.init({
    room_id: DataTypes.TIME,
    elapsed_time: {
      type: DataTypes.TIME,
      defaultValue: '00:00:00',
      validate: {
        isValidTime(value) {
          const timeRegex = /^([0-1]\d|2[0-3]):([0-5]\d):([0-5]\d)$/;
          if (!timeRegex.test(value)) {
            throw new Error('La duración debe estar en formato HH:MM:SS');
          }
        },
        minTime(value) {
          const minTime = '00:00:00'; // Time cannot be negative.
          if (value < minTime) {
            throw new Error('La duración debe ser iniciada en 00:00:00');
          }
        },
        maxTime(value) {
          const maxTime = '02:00:00'; // Two hours max.
          if (value > maxTime) {
            throw new Error('La duración no puede exceder las 2 horas');
          }
        },
      },
    },
    start_time: {
      type: DataTypes.TIME,
      defaultValue: DataTypes.TIME.NOW,
    },
    end_time: {
      type: DataTypes.TIME,
      allowNull: true,      // The time will be set at the end of the session.
    },
    status: {
      type: DataTypes.ENUM('open', 'close', 'suspended'),
      defaultValue: 'open',
    },
  }, {
    sequelize,
    modelName: 'Session',
  });
  return Session;
};