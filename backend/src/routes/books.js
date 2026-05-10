const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const auth = require('../middleware/auth');

/**
 * @swagger
 * /api/books/search:
 *   get:
 *     tags: [图书检索]
 *     summary: 搜索图书
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: keyword
 *         schema:
 *           type: string
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: page_size
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: 搜索结果
 */
router.get('/search', auth, bookController.searchBooks);

/**
 * @swagger
 * /api/books/categories:
 *   get:
 *     tags: [图书检索]
 *     summary: 获取图书分类
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: 分类列表
 */
router.get('/categories', auth, bookController.getCategories);

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     tags: [图书检索]
 *     summary: 获取图书详情
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: 图书详情
 */
router.get('/:id', auth, bookController.getBookDetail);

module.exports = router;
