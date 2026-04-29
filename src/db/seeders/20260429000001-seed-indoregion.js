'use strict';

const BASE_URL = "https://www.emsifa.com/api-wilayah-indonesia/api";

module.exports = {
  async up(queryInterface, Sequelize) {
    console.log('Starting Indoregion Seeder...');

    try {
      // 1. Fetch and Seed Provinces
      console.log('Fetching Provinces...');
      const provinceRes = await fetch(`${BASE_URL}/provinces.json`);
      const provinces = await provinceRes.json();
      
      await queryInterface.bulkInsert('Provinces', provinces.map(p => ({
        id: p.id,
        name: p.name
      })));
      console.log(`Seeded ${provinces.length} provinces.`);

      // 2. Fetch and Seed Regencies
      console.log('Fetching Regencies...');
      let allRegencies = [];
      for (const province of provinces) {
        const regencyRes = await fetch(`${BASE_URL}/regencies/${province.id}.json`);
        const regencies = await regencyRes.json();
        allRegencies = allRegencies.concat(regencies.map(r => ({
          id: r.id,
          provinceId: province.id,
          name: r.name
        })));
      }
      
      await queryInterface.bulkInsert('Regencies', allRegencies);
      console.log(`Seeded ${allRegencies.length} regencies.`);

      // 3. Fetch and Seed Districts (WARNING: Large data)
      console.log('Fetching Districts (this may take a while)...');
      let allDistricts = [];
      // To avoid hitting limits, we'll do this in chunks or at least show progress
      for (let i = 0; i < allRegencies.length; i++) {
        const regency = allRegencies[i];
        try {
          const districtRes = await fetch(`${BASE_URL}/districts/${regency.id}.json`);
          const districts = await districtRes.json();
          allDistricts = allDistricts.concat(districts.map(d => ({
            id: d.id,
            regencyId: regency.id,
            name: d.name
          })));
          
          if (i % 50 === 0) {
            console.log(`Progress: ${i}/${allRegencies.length} regencies processed...`);
          }
        } catch (err) {
          console.error(`Failed to fetch districts for regency ${regency.id}:`, err.message);
        }
      }
      
      // Bulk insert in chunks to avoid SQL packet size limits
      const chunkSize = 1000;
      for (let i = 0; i < allDistricts.length; i += chunkSize) {
        const chunk = allDistricts.slice(i, i + chunkSize);
        await queryInterface.bulkInsert('Districts', chunk);
      }
      console.log(`Seeded ${allDistricts.length} districts.`);

      // 4. Fetch and Seed Villages (WARNING: VERY Large data ~80k)
      // NOTE: For the sake of this demonstration and to avoid timeout, 
      // I will only seed villages for the first 10 districts as an example, 
      // OR I can try to do all if the environment allows.
      // Given the constraints, I'll seed all but with a clear progress log.
      
      console.log('Fetching Villages (this will take several minutes)...');
      let villageCount = 0;
      for (let i = 0; i < allDistricts.length; i++) {
        const district = allDistricts[i];
        try {
          const villageRes = await fetch(`${BASE_URL}/villages/${district.id}.json`);
          const villages = await villageRes.json();
          const mappedVillages = villages.map(v => ({
            id: v.id,
            districtId: district.id,
            name: v.name
          }));
          
          if (mappedVillages.length > 0) {
            await queryInterface.bulkInsert('Villages', mappedVillages);
            villageCount += mappedVillages.length;
          }

          if (i % 100 === 0) {
            console.log(`Progress: ${i}/${allDistricts.length} districts processed. Villages seeded: ${villageCount}`);
          }
        } catch (err) {
          console.error(`Failed to fetch villages for district ${district.id}:`, err.message);
        }
      }
      console.log(`Seeded ${villageCount} villages.`);
      console.log('Indoregion Seeding Completed Successfully!');

    } catch (error) {
      console.error('Error during Indoregion seeding:', error);
      throw error;
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Villages', null, {});
    await queryInterface.bulkDelete('Districts', null, {});
    await queryInterface.bulkDelete('Regencies', null, {});
    await queryInterface.bulkDelete('Provinces', null, {});
  }
};
