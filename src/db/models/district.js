'use strict';

module.exports = (sequelize, DataTypes) => {
  const District = sequelize.define('District', {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
      allowNull: false
    },
    regencyId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'Districts',
    timestamps: false
  });

  District.associate = (models) => {
    District.belongsTo(models.Regency, {
      foreignKey: 'regencyId',
      as: 'regency'
    });
    District.hasMany(models.Village, {
      foreignKey: 'districtId',
      as: 'villages'
    });
  };

  return District;
};
