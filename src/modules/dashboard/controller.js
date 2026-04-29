const { Siswa, Guru, Kelas, Mapel, Tagihan, Pembayaran, SystemLog } = require('../../db/models');
const { success, error } = require('../../utils/response');
const { Sequelize } = require('sequelize');

const getDashboardStats = async (req, res) => {
    try {
        const totalSiswa = await Siswa.count();
        const totalGuru = await Guru.count();
        const totalKelas = await Kelas.count();
        const totalMapel = await Mapel.count();

        const totalTagihan = await Tagihan.sum('jumlah') || 0;
        const totalPembayaran = await Pembayaran.sum('jumlahBayar') || 0;

        const recentLogs = await SystemLog.findAll({
            limit: 5,
            order: [['createdAt', 'DESC']]
        });

        const genderSiswa = await Siswa.findAll({
            attributes: [
                'gender',
                [Sequelize.fn('COUNT', Sequelize.col('id')), 'total']
            ],
            group: ['gender']
        });

        const data = {
            counts: {
                siswa: totalSiswa,
                guru: totalGuru,
                kelas: totalKelas,
                mapel: totalMapel
            },
            finance: {
                totalTagihan,
                totalPembayaran,
                remaining: totalTagihan - totalPembayaran
            },
            genderDistribution: genderSiswa,
            recentLogs
        };

        return success(res, "Dashboard stats fetched successfully", data);
    } catch (err) {
        return error(res, err.message, 500);
    }
};

module.exports = {
    getDashboardStats
};
