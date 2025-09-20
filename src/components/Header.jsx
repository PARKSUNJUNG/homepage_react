import "../styles/Header.css";
import logo_white from "../assets/images/logo_white.svg";
import logo_black from "../assets/images/logo.svg";
import menu_white from "../assets/images/menu-line_white.svg";
import menu_black from "../assets/images/menu-line.svg";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { routes } from "../routes.js";
import FullScreenMenu from "../pages/FullScreenMenu.jsx";

const Header = ({ bgcolor }) => {
  const [menus, setMenus] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8080/api/menucode")
      .then((res) => res.json())
      .then((data) => setMenus(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <header className="header">
      <div className="header_logo">
        <Link to="/">
          <img
            className="logo"
            src={bgcolor === "bglight" ? logo_black : logo_white}
            alt="로고"
          />
        </Link>
      </div>
      <div className="header_title">
        {menus.map((menu) => (
          <div className="menu_wrapper" key={menu.menuId}>
            <button className={`menu ${bgcolor}`}>{menu.menuName}</button>

            <ul className={`submenu ${bgcolor}`}>
              {menu.subMenu.map((sub) => (
                <li key={sub.menuId}>
                  {routes.map(({ path, menuId }) =>
                    sub.menuId === menuId ? (
                      <Link to={path} key={sub.menuId}>
                        {sub.menuName}
                      </Link>
                    ) : null
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="header_nav">
        <img
          className="menu"
          src={bgcolor === "bglight" ? menu_black : menu_white}
          alt="전체 메뉴"
          onClick={() => setOpen(!open)}
        ></img>

        <FullScreenMenu open={open} onClose={() => setOpen(false)} />
      </div>
    </header>
  );
};

export default Header;
