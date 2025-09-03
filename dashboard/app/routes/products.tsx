import type { Route } from "./+types/home";
import { Product } from "../components/products/Products";
import AdminLayout from "../layouts/AdminLayout";
export function meta({ }: Route.MetaArgs) {
    return [
        { title: "products" },
        { name: "products", content: "products!" },
    ];
}

export default function Products() {
    return (
        <AdminLayout>
            <Product />
        </AdminLayout>
    );
}
