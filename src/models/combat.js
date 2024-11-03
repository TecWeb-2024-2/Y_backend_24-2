'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Combat extends Model {
    static associate(models) {

      Combat.belongsTo(models.Session, {
        foreignKey: 'session_id',
        as: 'session',
      });

      Combat.belongsTo(models.Piece, {
        foreignKey: 'piece1_id',
        as: 'piece1',
      })

      Combat.belongsTo(models.Piece, {
        foreignKey: 'piece2_id',
        as: 'piece2',
      })
    }
  }

  Combat.init({
    session_id: DataTypes.INTEGER,
    piece1_id: DataTypes.INTEGER,
    piece2_id: DataTypes.INTEGER,
    winner: {
      type: DataTypes.INTEGER,
      defaultValue: null,
    },
    time_limit: {
      type: DataTypes.TIME,
      defaultValue: '00:00:00',
      validate: {
        notNull: true,  // won't allow null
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
      },
    },
  }, {
    sequelize,
    modelName: 'Combat',
  });
  return Combat;
};