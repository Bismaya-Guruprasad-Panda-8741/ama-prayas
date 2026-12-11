
import AdminDock from "@/components/admin/AdminDock";
import AdminHeader from "@/components/admin/AdminHeader";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen pb-24">
      <AdminHeader />
      {children}
      <AdminDock />
    </div>
  );
}
