const express = require('express')
const ResultatController = require('../Controller/resultatController');
const router = express.Router();
router.post('/', ResultatController.findAllByUser);
router.post('/', ResultatController.create);
router.patch('/:id', ResultatController.update);
module.exports = router;