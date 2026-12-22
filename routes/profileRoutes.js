const express = require('express');
const c = require('../controllers/profile.controller');
const validateId = require('../middleware/validateId');
const validateProfile = require('../middleware/validateProfile');

const router = express.Router();

router.get('/', c.list);
router.get('/:id', validateId, c.getOne);
router.post('/', validateProfile, c.create);
router.put('/:id', validateId, validateProfile, c.replace);
router.delete('/:id', validateId, c.remove);

module.exports = router;