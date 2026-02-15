const express = require('express');
const router = express.Router();
const {
    generatePrompt,
    getPrompts,
    getPrompt,
    updatePrompt,
    deletePrompt,
} = require('../controllers/promptController');
const { protect } = require('../middleware/auth');

// All prompt routes are protected
router.use(protect);

router.post('/generate', generatePrompt);
router.get('/', getPrompts);
router.get('/:id', getPrompt);
router.put('/:id', updatePrompt);
router.delete('/:id', deletePrompt);

module.exports = router;
