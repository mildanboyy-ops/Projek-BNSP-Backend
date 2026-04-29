'use strict';

module.exports = (sequelize, DataTypes) => {
  const Village = sequelize.define('Village', {
    id: {
      type: DataTypes.STRING,
      primaryKey: true,
      allowNull: false
    },
    districtId: {
      type: DataTypes.STRING,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    tableName: 'Villages',
    timestamps: false
  });

  Village.associate = (models) => {
    Village.belongsTo(models.District, {
      foreignKey: 'districtId',
      as: 'district'
    });
  };

  return Village;
};
