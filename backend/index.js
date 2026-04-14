const express = require('express'); 
const cors = require('cors'); 
const dotenv = require('dotenv'); 
const connectDB = require('./config/db'); 
const blogRoutes = require('./routes/blogRoutes'); 

dotenv.config(); 
connectDB(); 

const app = express(); 

// Middleware 
app.use(cors()); 
app.use(express.json()); 

// Routes 
app.use('/api/blogs', blogRoutes); 

const PORT = process.env.PORT || 8000; 
app.listen(PORT, () => { 
  console.log(`🚀 Backend Server running on http://localhost:${PORT}`); 
}); 
