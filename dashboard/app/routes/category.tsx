import type { Route } from "./+types/home";
import { Category } from "../components/categories/Category";
import AdminLayout from "../layouts/AdminLayout";
export function meta({ }: Route.MetaArgs) {
    return [
        { title: "Dashboard " },
        { name: "description", content: "Welcome to Dashboard!" },
    ];
}

export default function Categories() {

    return (
        <AdminLayout>
            <Category />
        </AdminLayout>
    );
}
