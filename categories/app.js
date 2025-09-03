var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const connectDB = require('./config/db');

const PORT = 8007;

var indexRouter = require('./routes/index');
var cateRouter = require('./routes/category');

var app = express();

// 1. Kết nối database
connectDB();

// 2. Sử dụng middleware CORS sớm nhất có thể
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
    credentials: true
}));

// 3. Middleware khác
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// 4. Routes
app.use('/', indexRouter);
app.use('/category', cateRouter);

// 5. Start server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});

module.exports = app;
