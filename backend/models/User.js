'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM('Farmer', 'Buyer', 'Deliverer', 'Admin'),
      defaultValue: 'Buyer'
    }
  }, {});
  User.associate = function(models) {
    User.hasMany(models.Product, { foreignKey: 'farmerId' });
    User.hasMany(models.Order, { as: 'buyer', foreignKey: 'buyerId' });
    User.hasMany(models.Order, { as: 'deliverer', foreignKey: 'delivererId' });
  };
  return User;
};
