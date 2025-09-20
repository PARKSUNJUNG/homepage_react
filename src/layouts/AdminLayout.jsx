import AdminNav from "../components/adminNav";
import AdminHeader from "../components/adminHeader";
import "../styles/admin/AdminLayout.css";
import { useLocation, Outlet } from "react-router-dom";
import { adminRoutes } from "../adminRoutes";

const AdminLayout = () => {
  const location = useLocation();

  const route = adminRoutes.find((r) => r.path === location.pathname);
  const menuId = route.menuId;

  return (
    <div className="adminPage">
      <AdminNav className="adminNav" />
      <div className="adminPage_right">
        <AdminHeader className="adminHeader" menuId={menuId} />
        <main className="adminMain">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
