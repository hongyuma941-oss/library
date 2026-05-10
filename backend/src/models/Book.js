const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Book = sequelize.define('Book', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  isbn: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
    comment: 'ISBN号',
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
    comment: '书名',
  },
  author: {
    type: DataTypes.STRING(100),
    comment: '作者',
  },
  publisher: {
    type: DataTypes.STRING(100),
    comment: '出版社',
  },
  publish_date: {
    type: DataTypes.DATEONLY,
    comment: '出版日期',
  },
  category: {
    type: DataTypes.STRING(50),
    comment: '分类',
  },
  call_number: {
    type: DataTypes.STRING(50),
    comment: '索书号',
  },
  location: {
    type: DataTypes.STRING(100),
    comment: '馆藏位置',
  },
  description: {
    type: DataTypes.TEXT,
    comment: '简介',
  },
  cover_url: {
    type: DataTypes.STRING(255),
    comment: '封面图片URL',
  },
  total_count: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    comment: '总册数',
  },
  available_count: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    comment: '可借册数',
  },
  status: {
    type: DataTypes.ENUM('available', 'borrowed', 'reserved', 'maintenance'),
    defaultValue: 'available',
    comment: '图书状态',
  },
}, {
  tableName: 'books',
});

module.exports = Book;
