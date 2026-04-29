'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    
    await queryInterface.bulkInsert('SystemLog', [
      {
        userId: 1,
        role: 'super_admin',
        action: 'DB_INIT',
        module: 'system',
        description: 'System database initialized with seed data.',
        ipAddress: '127.0.0.1',
        userAgent: 'Sequelize-CLI',
        createdAt: now,
        updatedAt: now
      },
      {
        userId: 1,
        role: 'admin',
        action: 'SETTING_UPDATE',
        module: 'settings',
        description: 'Updated school profile information.',
        ipAddress: '192.168.1.10',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('SystemLog', null, {});
  }
};
