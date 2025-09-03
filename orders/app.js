var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var orderRouter = require('./routes/orders'); // thêm

const { sequelize } = require("./models"); // thêm
const PORT = 8002;
var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cors(
    {
        origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175'],
        credentials: true
    }
));
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/api/orders', orderRouter); // thêm

// Kết nối database
sequelize.sync().then(() => {
    console.log("✅ PostgreSQL đã kết nối và đồng bộ");
}).catch((err) => {
    console.error("❌ Lỗi kết nối PostgreSQL:", err);
});
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);

});
module.exports = app;
