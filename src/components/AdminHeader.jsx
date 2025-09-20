import useAdminMenu from "../hooks/useAdminMenu";
import { useLocation } from "react-router-dom";

const AdminHeader = ({ menuId }) => {
  const { parent, child } = useAdminMenu();
  const location = useLocation();

  // 메뉴 이름
  const menu = child?.find((sub) => sub.id === menuId);
  const menuName = menu ? menu.name : "Dashboard";

  // 상위 메뉴
  const parentMenu = parent.flatMap((p) =>
    p.subMenu?.map((sub) => (sub.menuName === menuName ? p.name : null))
  );

  const regist = location.pathname.includes("register");
  const edit = location.pathname.includes("edit");

  let page = "";
  if (regist) page = "등록";
  else if (edit) page = "수정";

  return (
    <>
      <div className="admin_path">
        {menuName == "Dashboard" ? (
          <>Home</>
        ) : (
          <>
            Home &gt; {parentMenu} &gt; {menuName} {page ? page : null}
          </>
        )}
      </div>
      <h1>
        {menuName} {page ? page : null}
      </h1>
    </>
  );
};

export default AdminHeader;
