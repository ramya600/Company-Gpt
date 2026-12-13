const express =
  require('express');

const router =
  express.Router();

const {
  createHubspotContact
} = require(
  '../controllers/hubspot.controller'
);

router.post(
  '/create-contact',
  createHubspotContact
);

module.exports =
  router;