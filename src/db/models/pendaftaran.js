'use strict';

module.exports = (sequelize, DataTypes) => {
  const Pendaftaran = sequelize.define('Pendaftaran', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      unique: true
    },

    nama: {
      type: DataTypes.STRING,
      allowNull: false
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false
    },

    nisn: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    // ✅ INDORREGION
    provinceId: DataTypes.STRING,
    regencyId: DataTypes.STRING,
    districtId: DataTypes.STRING,
    villageId: DataTypes.STRING,

    status: {
      type: DataTypes.ENUM('PENDING', 'APPROVED', 'REJECTED'),
      defaultValue: 'PENDING'
    },

    tanggalDaftar: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }

  }, {
    tableName: 'Pendaftaran',
    timestamps: true
  });

  return Pendaftaran;
};