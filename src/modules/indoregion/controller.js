const indoregionService = require("./service");

// helper response biar konsisten (biar gak repetitif di tiap function)
const sendResponse = (res, data) => {
  res.json({
    success: true,
    data,
  });
};

const handleError = (res, err, message = "Something went wrong") => {
  console.error(err);
  res.status(500).json({
    success: false,
    message,
  });
};

// GET /provinces
const provinces = async (req, res) => {
  try {
    const data = await indoregionService.getProvinces();
    sendResponse(res, data);
  } catch (err) {
    handleError(res, err, "Failed to get provinces");
  }
};

// GET /regencies/:provinceId
const regencies = async (req, res) => {
  try {
    const { provinceId } = req.params;

    const data = await indoregionService.getRegencies(provinceId);
    sendResponse(res, data);
  } catch (err) {
    handleError(res, err, "Failed to get regencies");
  }
};

// GET /districts/:regencyId
const districts = async (req, res) => {
  try {
    const { regencyId } = req.params;

    const data = await indoregionService.getDistricts(regencyId);
    sendResponse(res, data);
  } catch (err) {
    handleError(res, err, "Failed to get districts");
  }
};

// GET /villages/:districtId
const villages = async (req, res) => {
  try {
    const { districtId } = req.params;

    const data = await indoregionService.getVillages(districtId);
    sendResponse(res, data);
  } catch (err) {
    handleError(res, err, "Failed to get villages");
  }
};

module.exports = {
  provinces,
  regencies,
  districts,
  villages,
};