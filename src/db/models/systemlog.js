'use strict';

module.exports = (sequelize, DataTypes) => {
  const SystemLog = sequelize.define('SystemLog', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    userId: DataTypes.INTEGER,
    role: DataTypes.STRING,
    action: {
      type: DataTypes.STRING,
      allowNull: false
    },
    module: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: DataTypes.TEXT,
    ipAddress: DataTypes.STRING,
    userAgent: DataTypes.STRING
  }, {
    tableName: 'SystemLog',
    timestamps: true
  });

  SystemLog.associate = function(models) {
    // Potential associations for admin/guru/siswa if needed
  };

  return SystemLog;
};
