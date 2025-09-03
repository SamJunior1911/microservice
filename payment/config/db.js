const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("payment_service", "postgres", "12345678", {
    host: "localhost",
    dialect: "postgres",
    logging: false,
    define: {
        schema: "public" // hoặc có thể bỏ dòng này luôn
    }
});

module.exports = sequelize;
