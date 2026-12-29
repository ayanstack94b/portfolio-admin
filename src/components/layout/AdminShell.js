import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";


export default function AdminShell({ children }) {
  return (
    <div className="flex min-h-screen bg-[#F4EFE5]">
      <AdminSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminHeader />

        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
