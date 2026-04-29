'use strict';

module.exports = (sequelize, DataTypes) => {

  const Guru = sequelize.define('Guru', {

    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },

    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      unique: true
    },

    nip: {
      type: DataTypes.STRING,
      unique: true
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false
    },

    phone: DataTypes.STRING,

    address: DataTypes.TEXT,

    gender: DataTypes.ENUM("L", "P"),

    birthDate: DataTypes.DATEONLY,

    avatar: DataTypes.STRING,

    lastLogin: DataTypes.DATE,

    isWaliKelas: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },

    status: {
      type: DataTypes.ENUM('aktif', 'nonaktif', 'guru'),
      defaultValue: 'guru'
    },

    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }

  }, {
    tableName: 'Guru',
    timestamps: true,
    paranoid: true
  });

  Guru.associate = function(models) {

    Guru.belongsToMany(models.Mapel, {
      through: 'GuruMapel',
      foreignKey: 'guruId',
      otherKey: 'mapelId',
      as: 'mapel'
    });

    Guru.hasMany(models.Jadwal, {
      foreignKey: 'guruId',
      as: 'jadwal'
    });

    Guru.hasMany(models.Nilai, {
      foreignKey: 'guruId',
      as: 'nilai'
    });

    Guru.hasMany(models.Tugas, {
      foreignKey: 'guruId',
      as: 'tugas'
    });

    Guru.hasOne(models.Kelas, {
      foreignKey: 'waliKelasId',
      as: 'kelasWali'
    });

    Guru.hasMany(models.Pengumuman, {
      foreignKey: 'createdById',
      constraints: false,
      scope: {
        createdByType: 'guru'
      },
      as: 'pengumuman'
    });

  };

  return Guru;
};