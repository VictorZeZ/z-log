import { Suspense } from "react";
import { DashboardUsers } from "@/components/pages/dashboard/users/DashboardUsers";

export default function DashboardUsersPage() {
  return (
    <Suspense>
      <DashboardUsers />
    </Suspense>
  );
}
