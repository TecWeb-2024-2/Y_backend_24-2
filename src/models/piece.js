'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Piece extends Model {
    static associate(models) {

      Piece.belongsTo(models.Square, {
        foreignKey: 'square_id',
        as: 'square',
      });

      Piece.hasOne(models.PlayerPiece, {
        foreignKey: 'piece_id',
        as: 'playerPiece',
        onDelete: 'CASCADE',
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
    square_id: DataTypes.INTEGER,
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: {
          msg: 'El nombre de la pieza no puede estar vacío.'
        },
        len: {
          args: [0, 20],
          msg: 'El nombre de la pieza debe tener entre 0 y 15 caracteres.'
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
    life: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'La vida debe ser un número entero.'
        },
        min: {
          args: 0,
          msg: 'La vida debe ser al menos 0.'
        },
        max: {
          args: 100,
          msg: 'La vida no puede exceder 100.'
        }
      }
    },
    atack: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El ataque debe ser un número entero.'
        },
        min: {
          args: 0,
          msg: 'El ataque debe ser al menos 0.'
        },
        max: {
          args: 100, 
          msg: 'El ataque no puede exceder 100.'
        }
      }
    },
    defense: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'La defensa debe ser un número entero.'
        },
        min: {
          args: 0,
          msg: 'La defensa debe ser al menos 0.'
        },
        max: {
          args: 100,
          msg: 'La defensa no puede exceder 100.'
        }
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
        min: {
          args: 0,
          msg: 'El porcentaje crítico debe ser al menos 0.'
        },
        max: {
          args: 100,
          msg: 'El porcentaje crítico no puede exceder 100.'
        }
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
        min: {
          args: 0,
          msg: 'El porcentaje de fallo debe ser al menos 0.'
        },
        max: {
          args: 100,
          msg: 'El porcentaje de fallo no puede exceder 100.'
        }
      }
    },
    movement_range: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El rango de movimiento debe ser un número entero.'
        },
        min: {
          args: 1,
          msg: 'El rango de movimiento debe ser al menos 1.'
        },
        max: {
          args: 8, // Board size
          msg: 'El rango de movimiento no puede exceder 8.'
        }
      }
    },
    atack_range: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        isInt: {
          msg: 'El rango de ataque debe ser un número entero.'
        },
        min: {
          args: 1,
          msg: 'El rango de ataque debe ser al menos 1.'
        },
        max: {
          args: 8, // Board size
          msg: 'El rango de ataque no puede exceder 8.'
        }
      }
    }
  }, {
    sequelize,
    modelName: 'Piece',
  });
  return Piece;
};