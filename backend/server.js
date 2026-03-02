const express = require('express');
const cors = require('cors');
require('dotenv').config();
const habitRoutes = require('./routes/habitRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// API Rasta
app.use('/api/habits', habitRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
