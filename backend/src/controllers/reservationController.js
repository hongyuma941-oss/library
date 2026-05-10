const { Book, Reservation, Notification } = require('../models');

exports.createReservation = async (req, res) => {
  try {
    const { book_id } = req.body;
    const user = req.user;

    const book = await Book.findByPk(book_id);
    if (!book) {
      return res.status(404).json({ code: 404, message: '图书不存在' });
    }

    const existingReservation = await Reservation.findOne({
      where: { user_id: user.id, book_id, status: 'waiting' },
    });
    if (existingReservation) {
      return res.status(400).json({ code: 400, message: '您已预约该书，请勿重复预约' });
    }

    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + 7);

    const reservation = await Reservation.create({
      user_id: user.id,
      book_id,
      expire_date: expireDate,
      status: 'waiting',
    });

    await Notification.create({
      user_id: user.id,
      type: 'arrival',
      title: '预约成功',
      content: `《${book.title}》预约成功，请留意到书通知。预约有效期至 ${expireDate.toISOString().split('T')[0]}`,
      related_id: reservation.id,
    });

    res.json({
      code: 200,
      message: '预约成功',
      data: reservation,
    });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.cancelReservation = async (req, res) => {
  try {
    const { reservation_id } = req.body;
    const user = req.user;

    const reservation = await Reservation.findOne({
      where: { id: reservation_id, user_id: user.id, status: 'waiting' },
    });

    if (!reservation) {
      return res.status(404).json({ code: 404, message: '预约记录不存在或已处理' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.json({ code: 200, message: '取消预约成功' });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.getMyReservations = async (req, res) => {
  try {
    const user = req.user;
    const { page = 1, page_size = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(page_size);

    const { rows, count } = await Reservation.findAndCountAll({
      where: { user_id: user.id },
      include: [{ model: Book, as: 'book', attributes: ['id', 'title', 'author', 'cover_url'] }],
      offset,
      limit: parseInt(page_size),
      order: [['created_at', 'DESC']],
    });

    res.json({
      code: 200,
      data: {
        list: rows,
        total: count,
        page: parseInt(page),
        page_size: parseInt(page_size),
      },
    });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};
