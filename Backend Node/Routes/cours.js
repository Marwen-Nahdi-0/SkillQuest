const express = require('express')
const CoursController = require('../Controller/coursController');
const router = express.Router();
router.get('/', CoursController.findAll);
router.post('/', CoursController.create);
router.patch('/:id', CoursController.update);
module.exports = router;