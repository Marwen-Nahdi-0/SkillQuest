const express = require('express')
const Auth = require('../Controller/auth');
const router = express.Router();
router.post('/login', Auth.login);
router.post('/mail', Auth.createMailAdd);
router.post('/validateur',Auth.validateur);
module.exports = router;