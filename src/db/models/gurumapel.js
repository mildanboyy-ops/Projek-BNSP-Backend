'use strict';

module.exports = (sequelize, DataTypes) => {
  const GuruMapel = sequelize.define('GuruMapel', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    guruId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    mapelId: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'GuruMapel',
    timestamps: true
  });

  GuruMapel.associate = function(models) {
    // Associations can be defined here if needed, 
    // but usually through tables don't need them directly 
    // since they are used in belongsToMany.
  };

  return GuruMapel;
};
