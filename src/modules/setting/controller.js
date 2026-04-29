const { Setting } = require('../../db/models');
const { success, error } = require('../../utils/response');

const getSettings = async (req, res) => {
    try {
        const settings = await Setting.findAll();
        return success(res, "Pengaturan sistem berhasil didapatkan", settings);
    } catch (err) {
        return error(res, err.message, 500);
    }
};

const updateSetting = async (req, res) => {
    try {
        const { key, value } = req.body;
        const [setting, created] = await Setting.findOrCreate({
            where: { key },
            defaults: { value }
        });

        if (!created) {
            await setting.update({ value });
        }

        return success(res, `Pengaturan ${key} berhasil diperbarui`, setting);
    } catch (err) {
        return error(res, err.message, 500);
    }
};

module.exports = {
    getSettings,
    updateSetting
};
