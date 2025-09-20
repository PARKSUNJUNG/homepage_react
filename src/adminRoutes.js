import AdminMain from "./pages/admin/AdminMain";
import AdminShareholders from "./pages/admin/AdminShareholders/AdminShareholders";
import AdminShareholdersReg from "./pages/admin/AdminShareholders/AdminShareholdersReg";
import AdminShareholdersEdit from "./pages/admin/AdminShareholders/AdminShareholdersEdit";
import AdminBOD from "./pages/admin/AdminBOD/AdminBOD";
import AdminBODmemberReg from "./pages/admin/AdminBOD/AdminBODmemberReg";
import AdminBODmemberEdit from "./pages/admin/AdminBOD/AdminBODmemberEdit";

export const adminRoutes = [
  //   { path: "/corporate/directors", component: Directors, menuId: 9 },
  { path: "/admin", component: AdminMain },
  {
    path: "/admin/corporate/shareholders/list",
    component: AdminShareholders,
    menuId: 8,
  },
  {
    path: "/admin/corporate/shareholders/register",
    component: AdminShareholdersReg,
    menuId: 8,
  },
  {
    path: "/admin/corporate/shareholders/edit",
    component: AdminShareholdersEdit,
    menuId: 8,
  },
  {
    path: "/admin/corporate/bod/list",
    component: AdminBOD,
    menuId: 9,
  },
  {
    path: "/admin/corporate/bod/member/reg",
    component: AdminBODmemberReg,
    menuId: 9,
  },
  {
    path: "/admin/corporate/bod/member/edit",
    component: AdminBODmemberEdit,
    menuId: 9,
  },
];
