'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert('Setting', [
      { key: 'school_name', value: 'SMK BISA HEBAT', group: 'general', createdAt: now, updatedAt: now },
      { key: 'academic_year', value: '2025/2026', group: 'academic', createdAt: now, updatedAt: now },
      { key: 'semester', value: 'Ganjil', group: 'academic', createdAt: now, updatedAt: now },
      { key: 'school_address', value: 'Jl. Pendidikan No. 123, Jakarta', group: 'general', createdAt: now, updatedAt: now },
      { key: 'school_email', value: 'info@smk-bisa.sch.id', group: 'general', createdAt: now, updatedAt: now }
    ], {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Setting', null, {});
  }
};
