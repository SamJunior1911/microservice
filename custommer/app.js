require("dotenv").config();
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
var cors = require('cors');
var logger = require('morgan');
const PORT = 8006;
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/login');
var taskRoutes = require('./routes/taskRoutes');

var app = express();
app.use(cors(
    {
        origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
        credentials: true
    }
));
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
connectDB();
app.use('/', indexRouter);
app.use('/api', usersRouter);
app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);

});
module.exports = app;
