const { SystemLog } = require('../../db/models');
const { success, error } = require('../../utils/response');

const getAllLogs = async (req, res) => {
    try {
        const logs = await SystemLog.findAll({
            order: [['createdAt', 'DESC']],
            limit: 100
        });
        return success(res, "System logs fetched successfully", logs);
    } catch (err) {
        return error(res, err.message, 500);
    }
};

module.exports = {
    getAllLogs
};
