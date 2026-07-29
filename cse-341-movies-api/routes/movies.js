const express = require('express');
const router = express.Router();
const moviesController = require('../controllers/movies');
const { movieValidationRules, movieIdValidationRules } = require('../validators/movies');
const { validate } = require('../validators/validate');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.get('/', moviesController.getAll);
router.get('/:id', movieIdValidationRules(), validate, moviesController.getSingle);
router.post('/', isAuthenticated, movieValidationRules(), validate, moviesController.createMovie); // #swagger.description = 'Creates a new movie. Requires GitHub OAuth login (returns 401 if not authenticated).'
router.put('/:id', isAuthenticated, movieIdValidationRules(), movieValidationRules(), validate, moviesController.updateMovie); // #swagger.description = 'Updates a movie. Requires GitHub OAuth login (returns 401 if not authenticated).'
router.delete('/:id', isAuthenticated, movieIdValidationRules(), validate, moviesController.deleteMovie); // #swagger.description = 'Deletes a movie. Requires GitHub OAuth login (returns 401 if not authenticated).'

module.exports = router;
