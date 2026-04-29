const { Notification } = require('../../db/models');
const { success, error } = require('../../utils/response');

const getMyNotifications = async (req, res) => {
    try {
        const { id, role } = req.user;
        const notifications = await Notification.findAll({
            where: { userId: id, userType: role },
            order: [['createdAt', 'DESC']],
            limit: 20
        });
        return success(res, "Notifikasi berhasil didapatkan", notifications);
    } catch (err) {
        return error(res, err.message, 500);
    }
};

const markAsRead = async (req, res) => {
    try {
        const { uuid } = req.params;
        const notification = await Notification.findOne({ where: { uuid, userId: req.user.id } });
        
        if (!notification) throw new Error("Notifikasi tidak ditemukan");

        await notification.update({ isRead: true });
        return success(res, "Notifikasi ditandai sebagai terbaca");
    } catch (err) {
        return error(res, err.message, 500);
    }
};

module.exports = {
    getMyNotifications,
    markAsRead
};
