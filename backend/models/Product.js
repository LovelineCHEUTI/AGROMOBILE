'use strict';
module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define('Product', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {});
  Product.associate = function(models) {
    Product.belongsTo(models.User, { as: 'farmer', foreignKey: 'farmerId' });
    Product.belongsToMany(models.Order, { through: 'OrderProducts' });
  };
  return Product;
};
