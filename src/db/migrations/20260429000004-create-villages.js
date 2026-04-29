'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Villages', {
      id: {
        type: Sequelize.STRING,
        primaryKey: true,
        allowNull: false
      },
      districtId: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'Districts',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      name: {
        type: Sequelize.STRING,
        allowNull: false
      }
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('Villages');
  }
};
