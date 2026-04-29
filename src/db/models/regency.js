'use strict';

module.exports = (sequelize, DataTypes) => {
  const Regency = sequelize.define('Regency', {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
      allowNull: false
    },
    provinceId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'Regencies',
    timestamps: false
  });

  Regency.associate = (models) => {
    Regency.belongsTo(models.Province, {
      foreignKey: 'provinceId',
      as: 'province'
    });
    Regency.hasMany(models.District, {
      foreignKey: 'regencyId',
      as: 'districts'
    });
  };

  return Regency;
};
