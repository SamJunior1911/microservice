import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),

    route("products", "routes/products.tsx"),
    route("category", "routes/category.tsx"),
    route("custommer", "routes/custommer.tsx"),
    route("orders", "routes/orders.tsx")
] satisfies RouteConfig;
