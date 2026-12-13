require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');

const chatRoutes =
  require('./routes/chat.routes');

const sopRoutes =
  require('./routes/sop.routes');

const hubspotRoutes =
  require('./routes/hubspot.routes');

const leadRoutes =
  require('./routes/lead.routes');

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {

  res.send(
    'CompanyGPT Backend Running'
  );

});

app.use(
  '/api/chat',
  chatRoutes
);

app.use(
  '/api/sops',
  sopRoutes
);

app.use(
  '/api/hubspot',
  hubspotRoutes
);

app.use(
  '/api/leads',
  leadRoutes
);

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `🚀 Server running on port ${PORT}`
  );

});