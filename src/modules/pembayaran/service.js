const db = require("../../db/models");
const { Pembayaran } = db

const tampilPembayaran = async () => {
    return await Pembayaran.findAll({
        order: [["createdAt", "DESC"]]
    });
};

const tampilPembayaranById = async (uuid) => {
    return await Pembayaran.findOne({
        where: { uuid }
    });
};

const tambahPembayaran = async (data) => {
    const transaction = await db.sequelize.transaction();
    try {
        const pembayaran = await Pembayaran.create(data, { transaction });
        
        if (data.tagihanId) {
            const tagihan = await db.Tagihan.findByPk(data.tagihanId) || 
                            await db.Tagihan.findOne({ where: { uuid: data.tagihanId } });
            
            if (tagihan) {
                await tagihan.update({ keterangan: "LUNAS" }, { transaction });
            }
        }

        await transaction.commit();
        return pembayaran;
    } catch (err) {
        await transaction.rollback();
        throw err;
    }
};

const ubahPembayaran = async (uuid, data) => {
    const pembayaran = await Pembayaran.findOne({ where: { uuid } });

    if (!pembayaran) return null;

    await pembayaran.update(data);
    return pembayaran;
};

const hapusPembayaran = async (uuid) => {
    const pembayaran = await Pembayaran.findOne({ where: { uuid } });

    if (!pembayaran) return null;

    await pembayaran.destroy();
    return true;
};

module.exports = {
    tampilPembayaran,
    tambahPembayaran,
    tampilPembayaranById,
    ubahPembayaran,
    hapusPembayaran
}