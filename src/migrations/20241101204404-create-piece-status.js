'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('PieceStatuses', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      piece_id: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Pieces',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
        allowNull: false
      },
      deleted: {
        type: Sequelize.BOOLEAN
      },
      actual_life: {
        type: Sequelize.INTEGER
      },
      actual_defense: {
        type: Sequelize.INTEGER
      },
      actual_atack: {
        type: Sequelize.INTEGER
      },
      actual_critical_percentage: {
        type: Sequelize.INTEGER
      },
      actual_miss_percentage: {
        type: Sequelize.INTEGER
      },
      defeated_pieces: {
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('PieceStatuses');
  }
};