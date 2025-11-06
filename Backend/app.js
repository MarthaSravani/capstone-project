const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // <-- CORS enabled
app.use(express.json());

// Your routes here
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on port ${process.env.PORT || 5000}`);
});
