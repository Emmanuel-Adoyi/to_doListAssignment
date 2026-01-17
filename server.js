require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');

const app = express();

// Connect to the database
connectDB();




// Middleware to parse JSON requests
app.use(express.json());



//Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));



//welcome route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the To-Do API!!' });
});




//start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});