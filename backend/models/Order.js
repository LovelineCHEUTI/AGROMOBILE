'use strict';
module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    status: {
      type: DataTypes.ENUM('Pending', 'Confirmed', 'Out for Delivery', 'Delivered'),
      defaultValue: 'Pending'
    }
  }, {});
  Order.associate = function(models) {
    Order.belongsTo(models.User, { as: 'buyer', foreignKey: 'buyerId' });
    Order.belongsTo(models.User, { as: 'deliverer', foreignKey: 'delivererId' });
    Order.belongsToMany(models.Product, { through: 'OrderProducts' });
  };
  return Order;
};
