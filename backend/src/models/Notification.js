const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Notification = sequelize.define('Notification', {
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
  type: {
    type: DataTypes.ENUM('arrival', 'overdue', 'system', 'renew'),
    allowNull: false,
    comment: '通知类型',
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
    comment: '通知标题',
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
    comment: '通知内容',
  },
  is_read: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    comment: '是否已读',
  },
  related_id: {
    type: DataTypes.INTEGER,
    comment: '关联记录ID',
  },
}, {
  tableName: 'notifications',
});

module.exports = Notification;
