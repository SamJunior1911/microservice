import type { Route } from "./+types/home";
import Orders from "../components/orders/Orders";
import AdminLayout from "../layouts/AdminLayout";

export default function Order() {

    return (

        <AdminLayout>
            <Orders />
        </AdminLayout>

    );
}
