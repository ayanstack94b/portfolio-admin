import SidebarBrand from "@/Sidebar/SidebarBrand";
import SidebarFooter from "@/Sidebar/SidebarFooter";
import SidebarNavigation from "@/Sidebar/SidebarNavigation";


export default function AdminSidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#382820]/10 bg-[#EAE2D5]">
      <SidebarBrand />

      <SidebarNavigation />

      <div className="mt-auto">
        <SidebarFooter />
        
      </div>
    </aside>
  );
}
