const express = require('express');

const router = express.Router();

const multer = require('multer');

const {
  uploadSop,
  askSopQuestion,
  getAllSops,
  deleteSop
} = require('../controllers/sop.controller');

const storage =
  multer.memoryStorage();

const upload =
  multer({
    storage
  });

router.get(
  '/',
  getAllSops
);

router.delete(
  '/:id',
  deleteSop
);

router.post(
  '/upload',
  upload.single('file'),
  uploadSop
);

router.post(
  '/ask',
  askSopQuestion
);

module.exports = router;