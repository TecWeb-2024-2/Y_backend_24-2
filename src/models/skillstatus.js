'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SkillStatus extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      SkillStatus.belongsTo(models.Skill, {
        foreignKey: 'skill_id',
        as: 'skill',
      });
    }
  }
  SkillStatus.init({
    skill_id: DataTypes.INTEGER,
    active: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'SkillStatus',
  });
  return SkillStatus;
};