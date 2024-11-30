'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Piece extends Model {
    static associate(models) {

      Piece.belongsTo(models.Session, {
        foreignKey: 'session_id',
        as: 'session',
      });

      Piece.hasOne(models.PieceStatus, {
        foreignKey: 'piece_id',
        as: 'pieceStatus',
        onDelete: 'CASCADE',
      });

      Piece.hasMany(models.Combat, {
        foreignKey: 'piece1_id',
        as: 'combats1',
        onDelete: 'CASCADE',
      });

      Piece.hasMany(models.Combat, {
        foreignKey: 'piece2_id',
        as: 'combats2',
        onDelete: 'CASCADE',
      });

      Piece.hasMany(models.Skill, {
        foreignKey: 'piece_id',
        as: 'skills',
        onDelete: 'CASCADE',
      })
    }
  }

  Piece.init({
    session_id: DataTypes.INTEGER,
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [['Rey', 'Reina', 'Torre', 'Alfil', 'Caballo', 'Peon']],
          msg: 'El nombre de la pieza debe ser uno de los siguientes: Rey, Reina, Torre, Alfil, Caballo o Peon.'
        },
        notEmpty: {
          msg: 'El nombre de la pieza no puede estar vacío.'
        },
        len: {
          args: [0, 20],
          msg: 'El nombre de la pieza debe tener entre 0 y 20 caracteres.'
        }
      }
    },
    color: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        isIn: {
          args: [['blanco', 'negro']],
          msg: 'El color de la pieza debe ser "blanco" o "negro".'
        }
      }
    },
    row: {
      type: DataTypes.INTEGER,
      validate: {
        min: {
          args: [0],
          msg: 'La fila debe estar entre 0 y 7'
        },
        max: {
          args: [7],
          msg: 'La fila debe estar entre 0 y 7'
        }
      }
    },
    column: {
      type: DataTypes.INTEGER,
      validate: {
        min: {
          args: [0],
          msg: 'La columna debe estar entre 0 y 7'
        },
        max: {
          args: [7],
          msg: 'La columna debe estar entre 0 y 7'
        }
      }
    },
    life: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'La vida debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('La vida debe ser al menos 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('La vida no puede exceder 100.');
          }
        },
      }
    },
    atack: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El ataque debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El ataque debe ser al menos 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('El ataque no puede exceder 100.');
          }
        },
      }
    },
    defense: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'La defensa debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('La defensa debe ser al menos 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('La defensa no puede exceder 100.');
          }
        },
      }
    },
    critical_percentage: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 70, // By README.md
      validate: {
        isInt: {
          msg: 'El porcentaje crítico debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El porcentaje crítico debe ser al menos 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('El porcentaje crítico no puede exceder 100.');
          }
        },
      }
    },
    miss_percentage: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 30, // By README.md
      validate: {
        isInt: {
          msg: 'El porcentaje de fallo debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 0) {
            throw new Error('El porcentaje de fallo debe ser al menos 0.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 100) {
            throw new Error('El porcentaje de fallo no puede exceder 100.');
          }
        },
      }
    },
    movement_range: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El rango de movimiento debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 1) {
            throw new Error('El rango de movimiento debe ser al menos 1.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 8) {
            throw new Error('El rango de movimiento no puede exceder 8.');
          }
        },
      }
    },
    atack_range: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El rango de ataque debe ser un número entero.'
        },
        isGreaterEqualThanMin(value) {
          if (value < 1) {
            throw new Error('El rango de ataque debe ser al menos 1.');
          }
        },
        isLesserEqualThanMax(value) {
          if (value > 8) {
            throw new Error('El rango de ataque no puede exceder 8.');
          }
        },
      }
    }
  }, {
    sequelize,
    modelName: 'Piece',
  });
  return Piece;
};