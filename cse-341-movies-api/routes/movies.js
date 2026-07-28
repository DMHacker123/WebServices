const express = require('express');
const router = express.Router();
const moviesController = require('../controllers/movies');
const { movieValidationRules, movieIdValidationRules } = require('../validators/movies');
const { validate } = require('../validators/validate');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.get('/', moviesController.getAll);
router.get('/:id', movieIdValidationRules(), validate, moviesController.getSingle);
router.post('/', isAuthenticated, movieValidationRules(), validate, moviesController.createMovie);
router.put('/:id', isAuthenticated, movieIdValidationRules(), movieValidationRules(), validate, moviesController.updateMovie);
router.delete('/:id', isAuthenticated, movieIdValidationRules(), validate, moviesController.deleteMovie);

module.exports = router;
