const { Siswa, Guru, Mapel, Pengumuman } = require('../../db/models');
const { success, error } = require('../../utils/response');
const { Op } = require('sequelize');

const globalSearch = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q) {
            return success(res, "Query pencarian kosong", {
                siswa: [],
                guru: [],
                mapel: [],
                pengumuman: []
            });
        }

        const [siswa, guru, mapel, pengumuman] = await Promise.all([
            Siswa.findAll({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%${q}%` } },
                        { nis: { [Op.like]: `%${q}%` } }
                    ]
                },
                attributes: { exclude: ['password', 'deletedAt'] },
                limit: 5
            }),
            Guru.findAll({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%${q}%` } },
                        { nip: { [Op.like]: `%${q}%` } }
                    ]
                },
                attributes: { exclude: ['password', 'deletedAt'] },
                limit: 5
            }),
            Mapel.findAll({
                where: {
                    name: { [Op.like]: `%${q}%` }
                },
                attributes: { exclude: ['deletedAt'] },
                limit: 5
            }),
            Pengumuman.findAll({
                where: {
                    title: { [Op.like]: `%${q}%` }
                },
                attributes: { exclude: ['deletedAt'] },
                limit: 5
            })
        ]);

        const data = {
            siswa,
            guru,
            mapel,
            pengumuman
        };

        return success(res, "Hasil pencarian global berhasil didapatkan", data);
    } catch (err) {
        return error(res, err.message, 500);
    }
};

module.exports = {
    globalSearch
};
