const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Reservation = sequelize.define('Reservation', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: '用户ID',
  },
  book_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    comment: '图书ID',
  },
  reserve_date: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    comment: '预约日期',
  },
  expire_date: {
    type: DataTypes.DATE,
    allowNull: false,
    comment: '预约截止日期',
  },
  status: {
    type: DataTypes.ENUM('waiting', 'fulfilled', 'cancelled', 'expired'),
    defaultValue: 'waiting',
    comment: '预约状态',
  },
  pickup_deadline: {
    type: DataTypes.DATE,
    comment: '取书截止时间',
  },
}, {
  tableName: 'reservations',
});

module.exports = Reservation;
