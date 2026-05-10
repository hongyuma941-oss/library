const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const auth = require('../middleware/auth');

/**
 * @swagger
 * /api/notification:
 *   get:
 *     tags: [消息通知]
 *     summary: 获取通知列表
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *       - in: query
 *         name: is_read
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
 *         description: 通知列表
 */
router.get('/', auth, notificationController.getNotifications);

/**
 * @swagger
 * /api/notification/read:
 *   put:
 *     tags: [消息通知]
 *     summary: 标记已读
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [notification_id]
 *             properties:
 *               notification_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: 标记成功
 */
router.put('/read', auth, notificationController.markAsRead);

/**
 * @swagger
 * /api/notification/read-all:
 *   put:
 *     tags: [消息通知]
 *     summary: 全部标记已读
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: 操作成功
 */
router.put('/read-all', auth, notificationController.markAllAsRead);

module.exports = router;
