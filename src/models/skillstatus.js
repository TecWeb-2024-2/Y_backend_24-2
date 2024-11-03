'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SkillStatus extends Model {
    static associate(models) {

      SkillStatus.belongsTo(models.Skill, {
        foreignKey: 'skill_id',
        as: 'skill',
      });
    }
  }

  SkillStatus.init({
    skill_id: DataTypes.INTEGER,
    active: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false
    },
  }, {
    sequelize,
    modelName: 'SkillStatus',
  });
  return SkillStatus;
};