var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const connectDB = require('./config/db');
var cors = require('cors');
const CateRoutes = require('./routes/cate');
var indexRouter = require('./routes/index');
var productsRouter = require('./routes/products');
const PORT = process.env.PORT || 8000;
var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));

app.set('view engine', 'ejs');

// Cho phép tất cả origin (hoặc cấu hình cụ thể nếu cần)
app.use(cors(
    {
        origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
        credentials: true  // Chỉ cho phép app frontend chạy ở đây truy cập
    }
));

connectDB();
app.use('/', indexRouter);
app.use('/products', productsRouter);
app.use('/cate', CateRoutes);
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);

});

module.exports = app;
