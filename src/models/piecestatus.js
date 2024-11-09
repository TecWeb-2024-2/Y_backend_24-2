'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PieceStatus extends Model {
    static associate(models) {

      PieceStatus.belongsTo(models.Piece, {
        foreignKey: 'piece_id',
        as: 'piece',
      });
    }
  }
  
  PieceStatus.init({
    piece_id: DataTypes.INTEGER,
    deleted: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    actual_life: {
      type: DataTypes.INTEGER,
      validate: {
        isInt: {
          msg: 'La vida actual debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('La vida actual no puede ser menor que 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('La vida actual no puede exceder 100.');
          }
        },
      }
    },
    actual_defense: {
      type: DataTypes.INTEGER,
      validate: {
        isInt: {
          msg: 'La defensa actual debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('La defensa actual no puede ser menor que 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('La defensa actual no puede exceder 100.');
          }
        },
      }
    },
    actual_atack: {
      type: DataTypes.INTEGER,
      validate: {
        isInt: {
          msg: 'El ataque actual debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El ataque actual no puede ser menor que 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('El ataque actual no puede exceder 100.');
          }
        },
      }
    },
    actual_critical_percentage: {
      type: DataTypes.INTEGER,
      defaultValue: 70, // By README.md
      validate: {
        isInt: {
          msg: 'El porcentaje crítico actual debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El porcentaje crítico actual no puede ser menor que 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('El porcentaje crítico actual no puede exceder 100.');
          }
        },
      }
    },
    actual_miss_percentage: {
      type: DataTypes.INTEGER,
      defaultValue: 30, // By README.md
      validate: {
        isInt: {
          msg: 'El porcentaje de fallo actual debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El porcentaje de fallo actual no puede ser menor que 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('El porcentaje de fallo actual no puede exceder 100.');
          }
        },
      }
    },
    defeated_pieces: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        isInt: {
          msg: 'El número de piezas derrotadas debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El número de piezas derrotadas no puede ser menor que 0.');
          }
        },
      }
    }
  }, {
    sequelize,
    modelName: 'PieceStatus',
  });
  return PieceStatus;
};