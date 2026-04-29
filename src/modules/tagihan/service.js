const db = require("../../db/models");
const { Tagihan } = db

const tampilTagihan = async () => {
    return await Tagihan.findAll({
        order: [["createdAt", "DESC"]]
    });
};

const tampilTagihanById = async (uuid) => {
    return await Tagihan.findOne({
        where: { uuid }
    });
};

const tambahTagihan = async (data) => {
    return await Tagihan.create(data);
};

const ubahTagihan = async (uuid, data) => {
    const tagihan = await Tagihan.findOne({
        where: { uuid }
    });

    if (!tagihan) return null;

    await tagihan.update(data);
    return tagihan;
};

const hapusTagihan = async (uuid) => {
    const tagihan = await Tagihan.findOne({
        where: { uuid }
    });

    if (!tagihan) return null;

    await tagihan.destroy();
    return true;
};

module.exports = {
    tampilTagihan,
    tambahTagihan,
    tampilTagihanById,
    ubahTagihan,
    hapusTagihan
}