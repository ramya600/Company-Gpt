const express = require('express');

const router = express.Router();

const {
  processChat,
  generateChecklist
} = require('../controllers/chat.controller');

router.post(
  '/',
  processChat
);

router.post(
  '/checklist',
  generateChecklist
);

module.exports = router;