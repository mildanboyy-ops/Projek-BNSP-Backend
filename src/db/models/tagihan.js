'use strict';

module.exports = (sequelize, DataTypes) => {

  const Tagihan = sequelize.define(
    'Tagihan',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },

      uuid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        unique: true
      },

      siswaId: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      bulan: {
        type: DataTypes.STRING,
        allowNull: false
      },

      tahun: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      jumlah: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

      status: {
        type: DataTypes.ENUM('UNPAID', 'PAID'),
        defaultValue: 'UNPAID'
      },

      keterangan: {
        type: DataTypes.STRING,
        allowNull: true
      },

      jatuhTempo: {
        type: DataTypes.DATE,
        allowNull: true
      },
      
      denda: {
        type: DataTypes.INTEGER,
        defaultValue: 0
      }
    },
    {
      tableName: 'Tagihan',
      timestamps: true
    }
  );

  Tagihan.associate = (models) => {

    Tagihan.belongsTo(models.Siswa, {
      foreignKey: 'siswaId',
      as: 'siswa'
    });

    Tagihan.hasMany(models.Pembayaran, {
      foreignKey: 'tagihanId',
      as: 'pembayaran'
    });

  };

  return Tagihan;
};