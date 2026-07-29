const express = require('express');
const router = express.Router();
const reviewsController = require('../controllers/reviews');
const { reviewValidationRules, reviewIdValidationRules } = require('../validators/reviews');
const { validate } = require('../validators/validate');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.get('/', reviewsController.getAll);
router.get('/:id', reviewIdValidationRules(), validate, reviewsController.getSingle);
router.post('/', isAuthenticated, reviewValidationRules(), validate, reviewsController.createReview); // #swagger.description = 'Creates a new review. Requires GitHub OAuth login (returns 401 if not authenticated).'
router.put('/:id', isAuthenticated, reviewIdValidationRules(), reviewValidationRules(), validate, reviewsController.updateReview); // #swagger.description = 'Updates a review. Requires GitHub OAuth login (returns 401 if not authenticated).'
router.delete('/:id', isAuthenticated, reviewIdValidationRules(), validate, reviewsController.deleteReview); // #swagger.description = 'Deletes a review. Requires GitHub OAuth login (returns 401 if not authenticated).'

module.exports = router;
