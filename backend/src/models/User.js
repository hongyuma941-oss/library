const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const bcrypt = require('bcryptjs');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  student_id: {
    type: DataTypes.STRING(20),
    allowNull: false,
    unique: true,
    comment: '学号',
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    comment: '姓名',
  },
  department: {
    type: DataTypes.STRING(100),
    comment: '院系',
  },
  major: {
    type: DataTypes.STRING(100),
    comment: '专业',
  },
  phone: {
    type: DataTypes.STRING(20),
    comment: '手机号',
  },
  email: {
    type: DataTypes.STRING(100),
    comment: '邮箱',
  },
  card_status: {
    type: DataTypes.ENUM('normal', 'suspended', 'expired'),
    defaultValue: 'normal',
    comment: '借阅证状态',
  },
  max_borrow_count: {
    type: DataTypes.INTEGER,
    defaultValue: 10,
    comment: '最大借阅数量',
  },
  current_borrow_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    comment: '当前借阅数量',
  },
}, {
  tableName: 'users',
  hooks: {
    beforeCreate: async (user) => {
      user.password = await bcrypt.hash(user.password, 10);
    },
    beforeUpdate: async (user) => {
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 10);
      }
    },
  },
});

User.prototype.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

User.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = User;
