const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("order_service", "postgres", "12345678", {
    host: "localhost",
    dialect: "postgres",
    schema: "orders",
});

module.exports = sequelize;