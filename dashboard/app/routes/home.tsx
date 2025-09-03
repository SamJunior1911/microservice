import type { Route } from "./+types/home";
import Dashboard1 from "../components/Dashboard";
import AdminLayout from "../layouts/AdminLayout";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Dashboard " },
    { name: "description", content: "Welcome to Dashboard!" },
  ];
}

export default function Dashboards() {

  return (

    <AdminLayout>
      <Dashboard1 />
    </AdminLayout>

  );
}
