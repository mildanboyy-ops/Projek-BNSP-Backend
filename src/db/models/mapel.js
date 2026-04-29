'use strict';

module.exports = (sequelize, DataTypes) => {

  const Mapel = sequelize.define('Mapel', {

    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      unique: true
    },

    kodeMapel: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    deskripsi: {
      type: DataTypes.TEXT
    },

    kategori: {
      type: DataTypes.STRING
    },

    guruId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },

    kelasId: {
      type: DataTypes.INTEGER,
      allowNull: true
    },

    status: {
      type: DataTypes.ENUM('aktif', 'nonaktif'),
      defaultValue: 'aktif'
    }

  }, {
    tableName: 'Mapel',
    timestamps: true,
    paranoid: true
  });

  Mapel.associate = function (models) {

    Mapel.belongsToMany(models.Guru, {
      through: 'GuruMapel',
      foreignKey: 'mapelId',
      otherKey: 'guruId',
      as: 'guru'
    });

    Mapel.belongsTo(models.Kelas, {
      foreignKey: 'kelasId',
      as: 'kelas'
    });

    Mapel.hasMany(models.Jadwal, {
      foreignKey: 'mapelId',
      as: 'jadwal'
    });

    Mapel.hasMany(models.Nilai, {
      foreignKey: 'mapelId',
      as: 'nilai'
    });

    Mapel.hasMany(models.Tugas, {
      foreignKey: 'mapelId',
      as: 'tugas'
    });

  };

  return Mapel;
};