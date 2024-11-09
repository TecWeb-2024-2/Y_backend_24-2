'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Skill extends Model {
    static associate(models) {

      Skill.belongsTo(models.Piece, {
        foreignKey: 'piece_id',
        as: 'piece',
      });

      Skill.hasOne(models.SkillStatus, {
        foreignKey: 'skill_id',
        as: 'skillStatus',
        onDelete: 'CASCADE',
      });
    }
  }

  Skill.init({
    piece_id: DataTypes.INTEGER,
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'El nombre de la habilidad no puede estar vacío.'
        },
        len: {
          args: [1, 30],
          msg: 'El nombre de la habilidad debe tener entre 1 y 30 caracteres.'
        }
      }
    },
    description: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: {
        len: {
          args: [0, 150],
          msg: 'La descripción de la habilidad no puede exceder los 150 caracteres.'
        }
      }
    },
    success_rate: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'La tasa de éxito debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('La tasa de éxito no puede ser menor que 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('La tasa de éxito no puede exceder 100.');
          }
        },
      }
    },
    percentage: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El porcentaje debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El porcentaje no puede ser menor que 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('El porcentaje no puede exceder 100.');
          }
        },
      }
    },
    cooldown: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El tiempo de recarga debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El tiempo de recarga no puede ser menor que 0.');
          }
        },
      }
    }
  }, {
    sequelize,
    modelName: 'Skill',
  });
  return Skill;
};