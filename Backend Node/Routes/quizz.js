const express = require('express')
const QuizzController = require('../Controller/quizzController');
const router = express.Router();
router.post('/all', QuizzController.findAllByChapiter);
router.post('/', QuizzController.create);
router.patch('/:id', QuizzController.update);
module.exports = router;