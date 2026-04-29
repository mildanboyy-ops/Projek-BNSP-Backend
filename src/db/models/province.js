'use strict';

module.exports = (sequelize, DataTypes) => {
  const Province = sequelize.define('Province', {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'Provinces',
    timestamps: false
  });

  Province.associate = (models) => {
    Province.hasMany(models.Regency, {
      foreignKey: 'provinceId',
      as: 'regencies'
    });
  };

  return Province;
};
