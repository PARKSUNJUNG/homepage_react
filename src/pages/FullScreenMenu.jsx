import "../styles/FullScreenMenu.css";
import { useState, useEffect } from "react";
import { routes } from "../routes.js";
import { Link } from "react-router-dom";

const FullScreenMenu = ({ open, onClose }) => {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/menucode")
      .then((res) => res.json())
      .then((data) => setMenus(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className={`overlay ${open ? "show" : ""}`}>
      <button className="close_btn" onClick={onClose}>
        ✕
      </button>

      {menus.map((menu) => (
        <div className="FullScreenMenu" key={menu.menuId}>
          <div className="fullscreen_menu">{menu.menuName}</div>

          <div>
            {menu.subMenu.map((sub) => (
              <div
                className="fullscreen_sub"
                key={sub.menuId}
                onClick={onClose}
              >
                {routes.map(({ path, menuId }) =>
                  sub.menuId === menuId ? (
                    <Link to={path} key={sub.menuId}>
                      {sub.menuName}
                    </Link>
                  ) : null
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FullScreenMenu;
