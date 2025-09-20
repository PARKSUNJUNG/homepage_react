import "../styles/admin/adminNav.css";
import logo_black from "../assets/images/logo.svg";
import arrow_down from "../assets/images/arrow-down.svg";
import arrow_up from "../assets/images/arrow-up.svg";
import { Link } from "react-router-dom";
import { useState } from "react";
import { adminRoutes } from "../adminRoutes";
import useAdminMenu from "../hooks/useAdminMenu";

const AdminNav = () => {
  const [open, setOpen] = useState(null);
  const { parent } = useAdminMenu();

  const toggle = (id) => {
    setOpen(open === id ? null : id);
  };

  return (
    <div className="admin_nav">
      <div className="admin_logo">
        <Link to="/admin">
          <img src={logo_black} alt="로고"></img>
        </Link>
      </div>
      <nav className="admin_list">
        <ul>
          {parent.map((menu) => (
            <li key={menu.id}>
              <div className="parent_menu" onClick={() => toggle(menu.id)}>
                {menu.name}

                <img
                  className="arrow_down"
                  src={open === menu.id ? arrow_up : arrow_down}
                  alt="아래 방향 화살표"
                />
              </div>

              {open === menu.id && menu.subMenu && (
                <ul className="sub_menu">
                  {menu.subMenu.map((sub) => (
                    <li key={sub.menuId}>
                      {(() => {
                        const route = adminRoutes.find(
                          (r) => r.menuId === sub.menuId
                        );
                        return route ? (
                          <Link to={route.path}>{sub.menuName}</Link>
                        ) : (
                          <span>{sub.menuName}</span>
                        );
                      })()}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default AdminNav;
