const jwt = require('jsonwebtoken');
const { User } = require('../models');

exports.login = async (req, res) => {
  try {
    const { student_id, password } = req.body;

    if (!student_id || !password) {
      return res.status(400).json({ code: 400, message: '请输入学号和密码' });
    }

    const user = await User.findOne({ where: { student_id } });
    if (!user) {
      return res.status(401).json({ code: 401, message: '学号或密码错误' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ code: 401, message: '学号或密码错误' });
    }

    const token = jwt.sign(
      { id: user.id, student_id: user.student_id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({
      code: 200,
      message: '登录成功',
      data: {
        token,
        user: {
          id: user.id,
          student_id: user.student_id,
          name: user.name,
          department: user.department,
          card_status: user.card_status,
        },
      },
    });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = req.user;
    res.json({
      code: 200,
      data: {
        id: user.id,
        student_id: user.student_id,
        name: user.name,
        department: user.department,
        major: user.major,
        phone: user.phone,
        email: user.email,
        card_status: user.card_status,
        max_borrow_count: user.max_borrow_count,
        current_borrow_count: user.current_borrow_count,
      },
    });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { old_password, new_password } = req.body;
    const user = req.user;

    const isMatch = await user.comparePassword(old_password);
    if (!isMatch) {
      return res.status(400).json({ code: 400, message: '原密码错误' });
    }

    user.password = new_password;
    await user.save();

    res.json({ code: 200, message: '密码修改成功' });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};
