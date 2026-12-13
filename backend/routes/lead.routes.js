const express =
  require('express');

const router =
  express.Router();

const {

  getLeads,

  deleteLead

} = require(
  '../controllers/lead.controller'
);

router.get(
  '/',
  getLeads
);

router.delete(
  '/:id',
  deleteLead
);

module.exports =
  router;