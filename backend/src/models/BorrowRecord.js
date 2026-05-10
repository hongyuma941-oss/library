const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const BorrowRecord = sequelize.define('BorrowRecord', {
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
  borrow_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    comment: '借阅日期',
  },
  due_date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    comment: '应还日期',
  },
  return_date: {
    type: DataTypes.DATEONLY,
    comment: '实际归还日期',
  },
  renew_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    comment: '续借次数',
  },
  status: {
    type: DataTypes.ENUM('borrowing', 'returned', 'overdue'),
    defaultValue: 'borrowing',
    comment: '借阅状态',
  },
  fine_amount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
    comment: '罚款金额',
  },
}, {
  tableName: 'borrow_records',
});

module.exports = BorrowRecord;
