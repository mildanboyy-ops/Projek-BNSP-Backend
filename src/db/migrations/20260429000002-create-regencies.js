'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Regencies', {
      id: {
        type: Sequelize.STRING,
        primaryKey: true,
        allowNull: false
      },
      provinceId: {
        type: Sequelize.STRING,
        allowNull: false,
        references: {
          model: 'Provinces',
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
    await queryInterface.dropTable('Regencies');
  }
};
