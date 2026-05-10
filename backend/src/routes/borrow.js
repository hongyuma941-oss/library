const express = require('express');
const router = express.Router();
const borrowController = require('../controllers/borrowController');
const auth = require('../middleware/auth');

/**
 * @swagger
 * /api/borrow:
 *   post:
 *     tags: [借阅管理]
 *     summary: 借阅图书
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [book_id]
 *             properties:
 *               book_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: 借阅成功
 */
router.post('/', auth, borrowController.borrowBook);

/**
 * @swagger
 * /api/borrow/return:
 *   post:
 *     tags: [借阅管理]
 *     summary: 归还图书
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [borrow_id]
 *             properties:
 *               borrow_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: 归还成功
 */
router.post('/return', auth, borrowController.returnBook);

/**
 * @swagger
 * /api/borrow/renew:
 *   post:
 *     tags: [借阅管理]
 *     summary: 续借图书
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [borrow_id]
 *             properties:
 *               borrow_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: 续借成功
 */
router.post('/renew', auth, borrowController.renewBook);

/**
 * @swagger
 * /api/borrow/history:
 *   get:
 *     tags: [借阅管理]
 *     summary: 借阅历史
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: status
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
 *         description: 借阅历史列表
 */
router.get('/history', auth, borrowController.getBorrowHistory);

module.exports = router;
