'use strict';

module.exports = (sequelize, DataTypes) => {
  const Materi = sequelize.define('Materi', {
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
    description: DataTypes.TEXT,
    fileUrl: {
      type: DataTypes.STRING,
      allowNull: false
    },
    mapelId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    guruId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'Materi',
    timestamps: true,
    paranoid: true
  });

  Materi.associate = function(models) {
    Materi.belongsTo(models.Mapel, {
      foreignKey: 'mapelId',
      as: 'mapel'
    });
    Materi.belongsTo(models.Guru, {
      foreignKey: 'guruId',
      as: 'guru'
    });
  };

  return Materi;
};
