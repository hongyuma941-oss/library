const { Notification } = require('../models');

exports.getNotifications = async (req, res) => {
  try {
    const user = req.user;
    const { type, is_read, page = 1, page_size = 20 } = req.query;
    const where = { user_id: user.id };

    if (type) where.type = type;
    if (is_read !== undefined) where.is_read = is_read === 'true';

    const offset = (parseInt(page) - 1) * parseInt(page_size);
    const { rows, count } = await Notification.findAndCountAll({
      where,
      offset,
      limit: parseInt(page_size),
      order: [['created_at', 'DESC']],
    });

    res.json({
      code: 200,
      data: {
        list: rows,
        total: count,
        unread_count: await Notification.count({
          where: { user_id: user.id, is_read: false },
        }),
        page: parseInt(page),
        page_size: parseInt(page_size),
      },
    });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const { notification_id } = req.body;
    const user = req.user;

    const notification = await Notification.findOne({
      where: { id: notification_id, user_id: user.id },
    });

    if (!notification) {
      return res.status(404).json({ code: 404, message: '通知不存在' });
    }

    notification.is_read = true;
    await notification.save();

    res.json({ code: 200, message: '已标记为已读' });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.markAllAsRead = async (req, res) => {
  try {
    await Notification.update(
      { is_read: true },
      { where: { user_id: req.user.id, is_read: false } }
    );
    res.json({ code: 200, message: '全部标记为已读' });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};
