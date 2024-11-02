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
        as: 'skillstatuses',
      });
    }
  }
  Skill.init({
    piece_id: DataTypes.INTEGER,
    name: DataTypes.STRING,
    description: DataTypes.STRING,
    success_rate: DataTypes.INTEGER,
    percentage: DataTypes.INTEGER,
    cooldown: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Skill',
  });
  return Skill;
};