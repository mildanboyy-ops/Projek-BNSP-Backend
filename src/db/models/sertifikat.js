'use strict';

module.exports = (sequelize, DataTypes) => {
  const Sertifikat = sequelize.define('Sertifikat', {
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
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    nomorSertifikat: {
      type: DataTypes.STRING,
      unique: true
    },
    fileUrl: {
      type: DataTypes.STRING,
      allowNull: false
    },
    siswaId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    tanggalTerbit: DataTypes.DATEONLY
  }, {
    tableName: 'Sertifikat',
    timestamps: true
  });

  Sertifikat.associate = function(models) {
    Sertifikat.belongsTo(models.Siswa, {
      foreignKey: 'siswaId',
      as: 'siswa'
    });
  };

  return Sertifikat;
};
