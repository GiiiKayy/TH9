const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const requireLogin = require('../middleware/authMiddleware');

router.get('/stats/class', requireLogin, studentController.getStatsByClass);
router.get('/stats', requireLogin, studentController.getStats); // Route thống kê đặt trước route :id
router.get('/', requireLogin, studentController.getAll);
router.post('/', requireLogin, studentController.create);
router.delete('/:id', requireLogin, studentController.delete);

module.exports = router;