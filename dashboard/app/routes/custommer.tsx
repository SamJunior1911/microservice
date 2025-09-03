import type { Route } from "./+types/home";
import { Custommer } from "../components/custommer/Custommers";
import AdminLayout from "../layouts/AdminLayout";
export function meta({ }: Route.MetaArgs) {
    return [
        { title: "custommer" },
        { name: "custommer", content: "custommers!" },
    ];
}

export default function Custommers() {
    return (
        <AdminLayout>
            <Custommer />
        </AdminLayout>
    );
}
