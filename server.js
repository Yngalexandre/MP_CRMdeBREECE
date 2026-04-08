const express = require('express');
const app = express();
const userRoutes = require('./routes/user.routes.js'); 
const contactRoutes = require('./routes/contact.routes.js');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require('dotenv').config({path: './config/.env'});
require('./config/db.js');
const {checkUser, requireAuth} = require('./middleware/auth.middleware.js');

app.use(cookieParser());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Jwt check for every GET request
app.use((req, res, next) => {
  if (req.method === "GET") {
    return checkUser(req, res, next);
  }
  next();
});

app.get('/jwtid', requireAuth, (req, res) => {
  res.status(200).send(res.locals.user._id);
});

// Routes
app.use('/api/user', userRoutes);
app.use('/api/contact', contactRoutes);

// Server
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
