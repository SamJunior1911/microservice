const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const OrderItem = sequelize.define("OrderItem", {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    orderId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: "orderId",
    },

    productId: {
        type: DataTypes.UUID,
        allowNull: false,
        field: "productId",

    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: "order_items",
    schema: "orders",
    timestamps: true,
});

module.exports = OrderItem;
