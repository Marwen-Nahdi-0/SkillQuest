const express = require('express')
const ChapiterController = require('../Controller/chapiterController');
const router = express.Router();
router.post('/all', ChapiterController.findAllByCours);
router.post('/', ChapiterController.create);
router.patch('/:id', ChapiterController.update);
module.exports = router;