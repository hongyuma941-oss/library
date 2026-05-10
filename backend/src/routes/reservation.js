const express = require('express');
const router = express.Router();
const reservationController = require('../controllers/reservationController');
const auth = require('../middleware/auth');

/**
 * @swagger
 * /api/reservation:
 *   post:
 *     tags: [图书预约]
 *     summary: 预约图书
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
 *         description: 预约成功
 */
router.post('/', auth, reservationController.createReservation);

/**
 * @swagger
 * /api/reservation/cancel:
 *   post:
 *     tags: [图书预约]
 *     summary: 取消预约
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [reservation_id]
 *             properties:
 *               reservation_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: 取消成功
 */
router.post('/cancel', auth, reservationController.cancelReservation);

/**
 * @swagger
 * /api/reservation/my:
 *   get:
 *     tags: [图书预约]
 *     summary: 我的预约列表
 *     security: [{ bearerAuth: [] }]
 *     parameters:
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
 *         description: 预约列表
 */
router.get('/my', auth, reservationController.getMyReservations);

module.exports = router;
