const express = require('express');
const foodController = require('../controllers/food.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');
const upload = multer({
    storage: multer.memoryStorage(),
 });


const router = express.Router();

router.post('/', authMiddleware.authFoodPartnerMiddleware, upload.single("video"), foodController.createFood);
router.get('/',authMiddleware.authUserMiddleware,foodController.getAllFoodItems);
router.post('/like', authMiddleware.authUserMiddleware, foodController.likeFood);
router.post('/save', authMiddleware.authUserMiddleware, foodController.savedFood);

module.exports = router;