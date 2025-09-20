import Header from "../components/Header";
import Footer from "../components/Footer";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { routes } from "../routes";

const DefaultLayout = ({ children }) => {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/menucode")
      .then((res) => res.json())
      .then((data) => setMenus(data))
      .catch((err) => console.error(err));
  }, []);

  const location = useLocation();
  console.log("location: " + location.pathname);

  const route = routes.find((r) => r.path === location.pathname);
  if (!route) return null;

  // 자식 메뉴
  const child_menu = menus
    .flatMap((menu) => menu.subMenu)
    .find((sub) => sub.menuId === route.menuId)?.menuName;

  // 부모 메뉴
  const parent_id = menus
    .flatMap((menu) => menu.subMenu)
    .find((sub) => sub.menuId === route.menuId)?.menuParent;

  const parent_menu = menus.find((m) => m.menuId === parent_id)?.menuName;

  return (
    <>
      <div className="default_background">
        <Header bgcolor={"bglight"} />
        <div className="default">
          <span className="default_path">
            {"Home >  "}
            {parent_menu}
            {"  >  "}
            {child_menu}
          </span>
          <span className="default_title">{child_menu}</span>
        </div>
        <main className="default_main">{children}</main>
      </div>
      <Footer />
    </>
  );
};

export default DefaultLayout;
