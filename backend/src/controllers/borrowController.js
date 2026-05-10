const { Book, BorrowRecord, Notification } = require('../models');
const { sequelize } = require('../config/db');

exports.borrowBook = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { book_id } = req.body;
    const user = req.user;

    if (user.card_status !== 'normal') {
      await t.rollback();
      return res.status(403).json({ code: 403, message: '借阅证状态异常，无法借阅' });
    }

    if (user.current_borrow_count >= user.max_borrow_count) {
      await t.rollback();
      return res.status(400).json({ code: 400, message: '已达最大借阅数量' });
    }

    const book = await Book.findByPk(book_id, { transaction: t });
    if (!book) {
      await t.rollback();
      return res.status(404).json({ code: 404, message: '图书不存在' });
    }

    if (book.available_count <= 0) {
      await t.rollback();
      return res.status(400).json({ code: 400, message: '该书已被借完，可进行预约' });
    }

    const existingBorrow = await BorrowRecord.findOne({
      where: { user_id: user.id, book_id, status: 'borrowing' },
      transaction: t,
    });
    if (existingBorrow) {
      await t.rollback();
      return res.status(400).json({ code: 400, message: '您已借阅该书，请勿重复借阅' });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 30);

    const borrowRecord = await BorrowRecord.create({
      user_id: user.id,
      book_id,
      borrow_date: new Date(),
      due_date: dueDate,
      status: 'borrowing',
    }, { transaction: t });

    book.available_count -= 1;
    await book.save({ transaction: t });

    user.current_borrow_count += 1;
    await user.save({ transaction: t });

    await t.commit();

    res.json({
      code: 200,
      message: '借阅成功',
      data: borrowRecord,
    });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.returnBook = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { borrow_id } = req.body;
    const user = req.user;

    const record = await BorrowRecord.findOne({
      where: { id: borrow_id, user_id: user.id, status: 'borrowing' },
      include: [{ model: Book, as: 'book' }],
      transaction: t,
    });

    if (!record) {
      await t.rollback();
      return res.status(404).json({ code: 404, message: '借阅记录不存在或已归还' });
    }

    record.return_date = new Date();
    record.status = 'returned';
    await record.save({ transaction: t });

    const book = await Book.findByPk(record.book_id, { transaction: t });
    book.available_count += 1;
    await book.save({ transaction: t });

    user.current_borrow_count -= 1;
    await user.save({ transaction: t });

    await t.commit();

    res.json({ code: 200, message: '归还成功' });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.renewBook = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { borrow_id } = req.body;
    const user = req.user;

    const record = await BorrowRecord.findOne({
      where: { id: borrow_id, user_id: user.id, status: 'borrowing' },
      include: [{ model: Book, as: 'book' }],
      transaction: t,
    });

    if (!record) {
      await t.rollback();
      return res.status(404).json({ code: 404, message: '借阅记录不存在' });
    }

    if (record.renew_count >= 1) {
      await t.rollback();
      return res.status(400).json({ code: 400, message: '该书已续借过一次，无法再次续借' });
    }

    const newDueDate = new Date(record.due_date);
    newDueDate.setDate(newDueDate.getDate() + 30);

    record.due_date = newDueDate;
    record.renew_count += 1;
    await record.save({ transaction: t });

    await Notification.create({
      user_id: user.id,
      type: 'renew',
      title: '续借成功',
      content: `《${record.book?.title || '未知图书'}》续借成功，新的应还日期为 ${newDueDate.toISOString().split('T')[0]}`,
      related_id: record.id,
    }, { transaction: t });

    await t.commit();

    res.json({
      code: 200,
      message: '续借成功',
      data: { new_due_date: newDueDate },
    });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.getBorrowHistory = async (req, res) => {
  try {
    const { status, page = 1, page_size = 20 } = req.query;
    const user = req.user;

    const where = { user_id: user.id };
    if (status) {
      where.status = status;
    }

    const offset = (parseInt(page) - 1) * parseInt(page_size);
    const { rows, count } = await BorrowRecord.findAndCountAll({
      where,
      include: [{ model: Book, as: 'book', attributes: ['id', 'title', 'author', 'cover_url', 'isbn'] }],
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
