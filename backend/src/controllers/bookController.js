const { Op } = require('sequelize');
const { Book } = require('../models');

exports.searchBooks = async (req, res) => {
  try {
    const { keyword, category, page = 1, page_size = 20 } = req.query;

    const where = {};
    if (keyword) {
      where[Op.or] = [
        { title: { [Op.like]: `%${keyword}%` } },
        { author: { [Op.like]: `%${keyword}%` } },
        { isbn: { [Op.like]: `%${keyword}%` } },
      ];
    }
    if (category) {
      where.category = category;
    }

    const offset = (parseInt(page) - 1) * parseInt(page_size);
    const { rows, count } = await Book.findAndCountAll({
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
        page: parseInt(page),
        page_size: parseInt(page_size),
      },
    });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.getBookDetail = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    if (!book) {
      return res.status(404).json({ code: 404, message: '图书不存在' });
    }
    res.json({ code: 200, data: book });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};

exports.getCategories = async (req, res) => {
  try {
    const categories = await Book.findAll({
      attributes: ['category'],
      group: ['category'],
      order: [['category', 'ASC']],
    });
    const list = categories.map((c) => c.category).filter(Boolean);
    res.json({ code: 200, data: list });
  } catch (error) {
    res.status(500).json({ code: 500, message: '服务器错误', error: error.message });
  }
};
