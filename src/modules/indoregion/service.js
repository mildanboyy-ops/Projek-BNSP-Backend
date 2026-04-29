const db = require("../../db/models");
const { Province, Regency, District, Village } = db;

// ambil semua provinsi dari database
const getProvinces = async () => {
  return await Province.findAll({
    order: [["name", "ASC"]]
  });
};

// kabupaten/kota berdasarkan provinceId dari database
const getRegencies = async (provinceId) => {
  if (!provinceId) throw new Error("provinceId is required");

  return await Regency.findAll({
    where: { provinceId },
    order: [["name", "ASC"]]
  });
};

// kecamatan dari database
const getDistricts = async (regencyId) => {
  if (!regencyId) throw new Error("regencyId is required");

  return await District.findAll({
    where: { regencyId },
    order: [["name", "ASC"]]
  });
};

// desa / kelurahan dari database
const getVillages = async (districtId) => {
  if (!districtId) throw new Error("districtId is required");

  return await Village.findAll({
    where: { districtId },
    order: [["name", "ASC"]]
  });
};

module.exports = {
  getProvinces,
  getRegencies,
  getDistricts,
  getVillages,
};