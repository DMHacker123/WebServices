const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviews');
const { reviewValidationRules, reviewIdValidationRules } = require('../validators/reviews');
const { validate } = require('../validators/validate');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.get('/', reviewsController.getAll);
router.get('/:id', reviewIdValidationRules(), validate, reviewsController.getSingle);
router.post('/', isAuthenticated, reviewValidationRules(), validate, reviewsController.createReview);
router.put('/:id', isAuthenticated, reviewIdValidationRules(), reviewValidationRules(), validate, reviewsController.updateReview);
router.delete('/:id', isAuthenticated, reviewIdValidationRules(), validate, reviewsController.deleteReview);

module.exports = router;
